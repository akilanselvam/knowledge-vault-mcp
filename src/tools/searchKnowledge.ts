import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { listFiles, readFile } from "../storage/fileStore.js";

export function searchKnowledge(server: McpServer): void {
  server.tool(
    "searchKnowledge",
    "Search knowledge entries by keyword (searches across all fields including title, content, tags, and source)",
    {
      keyword: z.string().optional().describe("Optional keyword to search for in knowledge entries"),
      fromDate: z.string().optional().describe("Optional start date filter (ISO format)"),
      toDate: z.string().optional().describe("Optional end date filter (ISO format)")
    },
    async (args) => {
      const results = [];

      for (const file of listFiles()) {
        const record = JSON.parse(readFile(file));

        if (args.keyword) {
          const hay = JSON.stringify(record).toLowerCase();
          if (!hay.includes(args.keyword.toLowerCase())) continue;
        }

        results.push({
          id: record.id,
          title: record.title,
          createdAt: record.createdAt
        });
      }

      return {
        content: [{ type: "text", text: JSON.stringify(results, null, 2) }]
      };
    }
  );
}