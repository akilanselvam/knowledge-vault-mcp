import http from "http";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import { getServer } from "./serverFactory.js";

// Store active transport - for single connection simplicity
let transport: SSEServerTransport | null = null;

const server = http.createServer(async (req, res) => {
  // Handle CORS if needed
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.statusCode = 200;
    res.end();
    return;
  }

  // Handle SSE endpoint - establishes the event stream
  if (req.method === "GET" && req.url === "/mcp") {
    transport = new SSEServerTransport("/messages", res);
    
    // Clean up on close
    res.on("close", () => {
      transport = null;
    });

    await getServer().connect(transport);
    return;
  }

  // Handle incoming messages from client
  if (req.method === "POST" && req.url?.startsWith("/messages")) {
    if (transport) {
      // Let the transport handle the POST message
      transport.handlePostMessage(req, res);
    } else {
      res.statusCode = 503;
      res.end("No active transport");
    }
    return;
  }

  res.statusCode = 404;
  res.end();
});

server.keepAliveTimeout = 0;
server.headersTimeout = 0;

server.listen(3000, () => {
  console.log("MCP SSE server listening on port 3000");
});