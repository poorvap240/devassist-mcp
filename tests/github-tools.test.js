
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach
} from "vitest";
import { registerGithubTools } from "../src/tools/github.js";

afterEach(() => {
  vi.unstubAllGlobals();
});

function createMockServer() {
  const tools = {};

  return {
    tools,
    tool(name, description, schema, handler) {
      tools[name] = handler;
    }
  };
}

function mockFetch(data) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(
      new Response(JSON.stringify(data), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      })
    )
  );
}

describe("GitHub MCP Tools", () => {
  let server;

  beforeEach(() => {
    server = createMockServer();
    registerGithubTools(server);
  });

  it("should fetch GitHub user profile", async () => {
    mockFetch({
      login: "testuser",
      name: "Test User",
      bio: "Developer",
      public_repos: 5,
      followers: 10,
      html_url: "https://github.com/testuser"
    });

    const result = await server.tools.get_github_user({
      username: "testuser"
    });

    expect(result.content[0].text).toContain("testuser");
    expect(result.isError).toBeUndefined();
  });

  it("should list repositories", async () => {
    mockFetch([{
      name: "test-repo",
      description: "Test project",
      language: "JavaScript",
      stargazers_count: 10,
      html_url: "https://github.com/testuser/test-repo"
    }]);

    const result = await server.tools.list_repos({
      username: "testuser",
      limit: 10
    });

    expect(JSON.parse(result.content[0].text)[0].name).toBe("test-repo");
  });

  it("should fetch repository details", async () => {
    mockFetch({
      name: "test-repo",
      description: "Test project",
      language: "JavaScript",
      stargazers_count: 10,
      forks_count: 2,
      open_issues_count: 3,
      default_branch: "main",
      html_url: "https://github.com/testuser/test-repo"
    });

    const result = await server.tools.get_repo_details({
      owner: "testuser",
      repo: "test-repo"
    });

    const data = JSON.parse(result.content[0].text);

    expect(data.name).toBe("test-repo");
    expect(data.stars).toBe(10);
  });

  it("should fetch repository issues and exclude pull requests", async () => {
    mockFetch([
      {
        number: 1,
        title: "Bug report",
        state: "open",
        user: { login: "contributor" },
        html_url: "https://github.com/testuser/test-repo/issues/1",
        created_at: "2026-12-15"
      },
      {
        number: 2,
        title: "Pull request",
        pull_request: {},
        state: "open",
        user: { login: "contributor" },
        html_url: "https://github.com/testuser/test-repo/pulls/2",
        created_at: "2026-12-15"
      }
    ]);

    const result = await server.tools.get_repo_issues({
      owner: "testuser",
      repo: "test-repo",
      limit: 10
    });

    const data = JSON.parse(result.content[0].text);

    expect(data).toHaveLength(1);
    expect(data[0].title).toBe("Bug report");
  });

  it("should fetch pull requests", async () => {
    mockFetch([{
      number: 5,
      title: "Add feature",
      state: "open",
      user: { login: "contributor" },
      head: { ref: "feature" },
      base: { ref: "main" },
      html_url: "https://github.com/testuser/test-repo/pull/5",
      created_at: "2026-12-15"
    }]);

    const result = await server.tools.get_repo_pull_requests({
      owner: "testuser",
      repo: "test-repo",
      limit: 10
    });

    const data = JSON.parse(result.content[0].text);

    expect(data[0].sourceBranch).toBe("feature");
    expect(data[0].targetBranch).toBe("main");
  });

  it("should search repositories", async () => {
    mockFetch({
      items: [{
        full_name: "testuser/test-repo",
        description: "Test project",
        language: "JavaScript",
        stargazers_count: 10,
        html_url: "https://github.com/testuser/test-repo"
      }]
    });

    const result = await server.tools.search_repositories({
      query: "javascript",
      limit: 10
    });

    const data = JSON.parse(result.content[0].text);

    expect(data[0].name).toBe("testuser/test-repo");
  });

  it("should return an error for GitHub API failures", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("Not Found", { status: 404 })
      )
    );

    const result = await server.tools.get_github_user({
      username: "unknown-user"
    });

    expect(result.isError).toBe(true);
    expect(result.content[0].text).toContain("not found");
  });
});
