import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { readFile } from "../storage/fileStore.js";

export function getKnowledge(server: McpServer): void {
  server.tool(
    "getKnowledge",
    "Retrieve a knowledge entry by ID, returning the full record with all fields",
    {
      id: z.string().describe("ID of the knowledge entry to retrieve")
    },
    async (args) => {
      return {
        content: [
          { type: "text", text: readFile(`${args.id}.json`) }
        ]
      };
    }
  );
}