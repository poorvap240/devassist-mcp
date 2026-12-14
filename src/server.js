
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { registerGithubTools } from "./tools/github.js";

export function createServer() {
  const server = new McpServer({
    name: "devassist-mcp",
    version: "1.0.0"
  });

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

  registerGithubTools(server);

  return server;
}
