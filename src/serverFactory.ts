import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createKnowledge } from "./tools/createKnowledge.js";
import { updateKnowledge } from "./tools/updateKnowledge.js";
import { deleteKnowledge } from "./tools/deleteKnowledge.js";
import { getKnowledge } from "./tools/getKnowledge.js";
import { listKnowledge } from "./tools/listKnowledge.js";
import { searchKnowledge } from "./tools/searchKnowledge.js";

export function getServer(): McpServer {
  const server = new McpServer({
    name: "knowledge-vault-mcp",
    version: "0.1.0",
    capabilities: { tools: {} }
  });

  createKnowledge(server);
  updateKnowledge(server);
  deleteKnowledge(server);
  getKnowledge(server);
  listKnowledge(server);
  searchKnowledge(server);

  return server;
}