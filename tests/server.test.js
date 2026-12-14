
import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
  vi
} from "vitest";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createServer } from "../src/server.js";

describe("MCP Server Integration", () => {
  let client;
  let server;

  beforeEach(async () => {
    const [clientTransport, serverTransport] =
      InMemoryTransport.createLinkedPair();

    server = createServer();

    client = new Client({
      name: "devassist-test-client",
      version: "1.0.0"
    });

    await Promise.all([
      server.connect(serverTransport),
      client.connect(clientTransport)
    ]);
  });

  afterEach(async () => {
    vi.unstubAllGlobals();
    await client?.close();
    await server?.close();
  });

  it("should register all 7 tools", async () => {
    const response = await client.listTools();
    const toolNames = response.tools.map((tool) => tool.name);

    expect(toolNames).toHaveLength(7);
    expect(toolNames).toContain("calculate");
    expect(toolNames).toContain("get_github_user");
    expect(toolNames).toContain("list_repos");
    expect(toolNames).toContain("get_repo_details");
    expect(toolNames).toContain("get_repo_issues");
    expect(toolNames).toContain("get_repo_pull_requests");
    expect(toolNames).toContain("search_repositories");
  });

  it("should calculate correctly through MCP client", async () => {
    const result = await client.callTool({
      name: "calculate",
      arguments: {
        a: 10,
        b: 3,
        operation: "multiply"
      }
    });

    expect(result.content[0].text).toBe("Result: 30");
  });

  it("should handle division by zero", async () => {
    const result = await client.callTool({
      name: "calculate",
      arguments: {
        a: 10,
        b: 0,
        operation: "divide"
      }
    });

    expect(result.isError).toBe(true);
  });

  it("should call GitHub user tool through MCP client", async () => {
    const mockUser = {
      login: "testuser",
      name: "Test User",
      bio: "Developer",
      public_repos: 5,
      followers: 10
    };

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify(mockUser), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        })
      )
    );

    const result = await client.callTool({
      name: "get_github_user",
      arguments: {
        username: "testuser"
      }
    });

    expect(result.isError).not.toBe(true);
    expect(result.content[0].text).toContain("testuser");
  });
});
