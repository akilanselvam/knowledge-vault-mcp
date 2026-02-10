import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { readFile, writeFile } from "../storage/fileStore.js";

export function updateKnowledge(server: McpServer): void {
  server.tool(
    "updateKnowledge",
    "Update the content of an existing knowledge entry by ID",
    {
      id: z.string().describe("ID of the knowledge entry to update"),
      content: z.string().describe("New content to replace the existing content")
    },
    async (args) => {
      const existing = JSON.parse(readFile(`${args.id}.json`));

      writeFile(
        `${args.id}.json`,
        JSON.stringify(
          {
            ...existing,
            content: args.content,
            updatedAt: new Date().toISOString()
          },
          null,
          2
        )
      );

      return {
        content: [{ type: "text", text: `Knowledge ${args.id} updated` }]
      };
    }
  );
}