
import express from "express";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createServer } from "./server.js";

const app = express();
app.use(express.json());
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "DevAssist MCP"
  });
});

const PORT = process.env.PORT || 3000;
const AUTH_TOKEN = process.env.MCP_AUTH_TOKEN;

// Protect the MCP endpoint with a bearer token
app.use("/mcp", (req, res, next) => {
  if (!AUTH_TOKEN) {
    return res.status(503).json({
      error: "Server authentication is not configured."
    });
  }

  const authHeader = req.headers.authorization;

  if (authHeader !== `Bearer ${AUTH_TOKEN}`) {
    return res.status(401).json({
      error: "Unauthorized"
    });
  }

  next();
});

// Streamable HTTP MCP endpoint
app.post("/mcp", async (req, res) => {
  const server = createServer();

  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true
  });

  try {
    res.on("close", () => {
      transport.close();
      server.close();
    });

    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error("MCP request error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        error: "Internal server error"
      });
    }
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`DevAssist MCP HTTP server running on port ${PORT}`);
});
