
import { z } from "zod";

export function registerGithubTools(server) {
  server.tool(
    "get_github_user",
    "Fetch public GitHub profile information",
    {
      username: z.string().min(1)
    },
    async ({ username }) => {
      try {
        const response = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        if (!response.ok) {
          return {
            isError: true,
            content: [{
              type: "text",
              text: `GitHub API error: ${response.status}`
            }]
          };
        }

        const user = await response.json();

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
          content: [{
            type: "text",
            text: error.message
          }]
        };
      }
    }
  );
}
