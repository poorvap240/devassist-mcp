
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import { registerGithubTools } from "./tools/github.js";

// 1. Create MCP Server
const server = new McpServer({
  name: "devassist-mcp",
  version: "1.0.0"
});

// 2. Register Calculator Tool
server.tool(
  "calculate",
  "Perform basic mathematical calculations",
  {
    a: z.number(),
    b: z.number(),
    operation: z.enum(["add", "subtract", "multiply", "divide"])
  },
  async ({ a, b, operation }) => {
    let result;

    switch (operation) {
      case "add":
        result = a + b;
        break;

      case "subtract":
        result = a - b;
        break;

      case "multiply":
        result = a * b;
        break;

      case "divide":
        if (b === 0) {
          return {
            isError: true,
            content: [
              { type: "text", text: "Cannot divide by zero!" }
            ]
          };
        }
        result = a / b;
        break;
    }

    return {
      content: [
        {
          type: "text",
          text: `Result: ${result}`
        }
      ]
    };
  }
);

// 3. Register GitHub Tools
registerGithubTools(server);

// 4. Create STDIO Transport
const transport = new StdioServerTransport();

// 5. Connect MCP Server
await server.connect(transport);

console.error("DevAssist MCP Server is running!");
