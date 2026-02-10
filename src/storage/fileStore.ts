import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const DATA_DIR = path.resolve(__dirname, "../../data");

export function ensureDataDir(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export function writeFile(name: string, content: string): void {
  ensureDataDir();
  fs.writeFileSync(path.join(DATA_DIR, name), content, "utf-8");
}

export function readFile(name: string): string {
  return fs.readFileSync(path.join(DATA_DIR, name), "utf-8");
}

export function deleteFile(name: string): void {
  fs.unlinkSync(path.join(DATA_DIR, name));
}

export function listFiles(): string[] {
  ensureDataDir();
  return fs.readdirSync(DATA_DIR).filter(f => f.endsWith(".json"));
}
