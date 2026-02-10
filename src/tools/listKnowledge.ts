import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { listFiles, readFile } from "../storage/fileStore.js";
import { KnowledgeRecord } from "../schema/knowledgeSchema.js";

export function listKnowledge(server: McpServer): void {
  server.tool(
    "listKnowledge",
    "List all knowledge entries with summary information (id, title, tags, createdAt)",
    {},
    async () => {
      const files = listFiles();

      const summaries = files.map(file => {
        const record: KnowledgeRecord = JSON.parse(readFile(file));
        return {
          id: record.id,
          title: record.title,
          tags: record.tags,
          createdAt: record.createdAt
        };
      });

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(summaries, null, 2)
          }
        ]
      };
    }
  );
}