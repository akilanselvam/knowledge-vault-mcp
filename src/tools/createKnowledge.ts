import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { writeFile } from "../storage/fileStore.js";

export function createKnowledge(server: McpServer): void {
  server.tool(
    "createKnowledge",
    "Create a new knowledge entry with title, content, optional tags, and source",
    {
      title: z.string().describe("Title of the knowledge entry"),
      content: z.string().describe("Main content of the knowledge entry"),
      tags: z.array(z.string()).optional().describe("Optional array of tags for categorization"),
      source: z.string().optional().describe("Optional source reference (defaults to 'manual')")
    },
    async (args) => {
      const id = `kv-${Date.now()}`;

      writeFile(
        `${id}.json`,
        JSON.stringify(
          {
            id,
            title: args.title,
            content: args.content,
            tags: args.tags ?? [],
            source: args.source ?? "manual",
            createdAt: new Date().toISOString()
          },
          null,
          2
        )
      );

      return {
        content: [{ type: "text", text: `Knowledge created with id ${id}` }]
      };
    }
  );
}