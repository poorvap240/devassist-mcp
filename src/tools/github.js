
import { z } from "zod";

// Common GitHub API helper
export async function githubGet(path)  {
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28"
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  let response;

  try {
    response = await fetch(`https://api.github.com${path}`, {
      headers,
      signal: AbortSignal.timeout(10000)
    });
  } catch (error) {
    if (
      error.name === "TimeoutError" ||
      error.name === "AbortError"
    ) {
      throw new Error("GitHub API request timed out. Try again.");
    }

    throw new Error(
      "Network error. Please check your internet connection."
    );
  }

  if (!response.ok) {
    const remaining = response.headers.get("x-ratelimit-remaining");
    const message = await response.text();

    if (remaining === "0" || response.status === 429) {
      throw new Error("GitHub API rate limit exceeded. Try again later.");
    }

    if (
      response.status === 403 &&
      message.toLowerCase().includes("rate limit")
    ) {
      throw new Error("GitHub secondary rate limit exceeded.");
    }

    if (response.status === 404) {
      throw new Error(
        "GitHub resource not found. Check the username or repository."
      );
    }

    throw new Error(`GitHub API error: ${response.status}`);
  }

  try {
    return await response.json();
  } catch {
    throw new Error("GitHub returned an invalid response.");
  }
}


// Register all GitHub tools
export function registerGithubTools(server) {

  // 1. Get GitHub User
  server.tool(
    "get_github_user",
    "Fetch public GitHub profile information",
    {
      username: z.string().trim().min(1)
    },
    async ({ username }) => {
      try {
        const user = await githubGet(
          `/users/${encodeURIComponent(username)}`
        );

        return {
          content: [{
            type: "text",
            text: JSON.stringify({
              username: user.login,
              name: user.name,
              bio: user.bio,
              publicRepos: user.public_repos,
              followers: user.followers,
              profile: user.html_url
            }, null, 2)
          }]
        };
      } catch (error) {
        return {
          isError: true,
          content: [{ type: "text", text: error.message }]
        };
      }
    }
  );


  // 2. List Repositories
  server.tool(
    "list_repos",
    "List a user's public repositories, most recently updated first",
    {
      username: z.string().trim().min(1),
      limit: z.number().int().min(1).max(30).default(10)
    },
    async ({ username, limit }) => {
      try {
        const repos = await githubGet(
          `/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=${limit}`
        );

        const result = repos.map((repo) => ({
          name: repo.name,
          description: repo.description,
          language: repo.language,
          stars: repo.stargazers_count,
          url: repo.html_url
        }));

        return {
          content: [{
            type: "text",
            text: JSON.stringify(result, null, 2)
          }]
        };
      } catch (error) {
        return {
          isError: true,
          content: [{ type: "text", text: error.message }]
        };
      }
    }
  );


  // 3. Get Repository Details
  server.tool(
    "get_repo_details",
    "Fetch detailed information about a GitHub repository",
    {
      owner: z.string().trim().min(1),
      repo: z.string().trim().min(1)
    },
    async ({ owner, repo }) => {
      try {
        const data = await githubGet(
          `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`
        );

        const result = {
          name: data.name,
          description: data.description,
          language: data.language,
          stars: data.stargazers_count,
          forks: data.forks_count,
          openIssues: data.open_issues_count,
          defaultBranch: data.default_branch,
          url: data.html_url
        };

        return {
          content: [{
            type: "text",
            text: JSON.stringify(result, null, 2)
          }]
        };
      } catch (error) {
        return {
          isError: true,
          content: [{ type: "text", text: error.message }]
        };
      }
    }
  );


  // 4. Get Repository Issues
  server.tool(
    "get_repo_issues",
    "Fetch open issues from a GitHub repository",
    {
      owner: z.string().trim().min(1),
      repo: z.string().trim().min(1),
      limit: z.number().int().min(1).max(30).default(10)
    },
    async ({ owner, repo, limit }) => {
      try {
        const issues = await githubGet(
          `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/issues?state=open&per_page=${limit}`
        );

        const result = issues
          .filter((issue) => !issue.pull_request)
          .map((issue) => ({
            number: issue.number,
            title: issue.title,
            state: issue.state,
            author: issue.user.login,
            url: issue.html_url,
            createdAt: issue.created_at
          }));

        return {
          content: [{
            type: "text",
            text: JSON.stringify(result, null, 2)
          }]
        };
      } catch (error) {
        return {
          isError: true,
          content: [{ type: "text", text: error.message }]
        };
      }
    }
  );


  // 5. Get Repository Pull Requests
  server.tool(
    "get_repo_pull_requests",
    "Fetch pull requests from a GitHub repository",
    {
      owner: z.string().trim().min(1),
      repo: z.string().trim().min(1),
      limit: z.number().int().min(1).max(30).default(10)
    },
    async ({ owner, repo, limit }) => {
      try {
        const prs = await githubGet(
          `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/pulls?state=all&per_page=${limit}`
        );

        const result = prs.map((pr) => ({
          number: pr.number,
          title: pr.title,
          state: pr.state,
          author: pr.user.login,
          sourceBranch: pr.head.ref,
          targetBranch: pr.base.ref,
          url: pr.html_url,
          createdAt: pr.created_at
        }));

        return {
          content: [{
            type: "text",
            text: JSON.stringify(result, null, 2)
          }]
        };
      } catch (error) {
        return {
          isError: true,
          content: [{ type: "text", text: error.message }]
        };
      }
    }
  );


  // 6. Search Repositories
  server.tool(
    "search_repositories",
    "Search GitHub repositories by keyword",
    {
      query: z.string().trim().min(1),
      limit: z.number().int().min(1).max(30).default(10)
    },
    async ({ query, limit }) => {
      try {
        const data = await githubGet(
          `/search/repositories?q=${encodeURIComponent(query)}&sort=stars&per_page=${limit}`
        );

        const result = data.items.map((repo) => ({
          name: repo.full_name,
          description: repo.description,
          language: repo.language,
          stars: repo.stargazers_count,
          url: repo.html_url
        }));

        return {
          content: [{
            type: "text",
            text: JSON.stringify(result, null, 2)
          }]
        };
      } catch (error) {
        return {
          isError: true,
          content: [{ type: "text", text: error.message }]
        };
      }
    }
  );

}
