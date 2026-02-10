import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { deleteFile } from "../storage/fileStore.js";

export function deleteKnowledge(server: McpServer): void {
  server.tool(
    "deleteKnowledge",
    "Delete a knowledge entry by ID",
    {
      id: z.string().describe("ID of the knowledge entry to delete")
    },
    async (args) => {
      deleteFile(`${args.id}.json`);
      return {
        content: [{ type: "text", text: `Knowledge ${args.id} deleted` }]
      };
    }
  );
}