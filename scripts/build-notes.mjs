// Walks /notes and writes src/generated/notes.json (folder tree + note contents).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const notesDir = path.join(root, "notes");
const outDir = path.join(root, "src", "generated");

function clean(md) {
  return md
    .replace(/^\uFEFF/, "")
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "") // frontmatter
    .replace(/!\[\[[^\]]*\]\]/g, "") // obsidian embeds
    .replace(/%%[\s\S]*?%%/g, ""); // obsidian comments
}

function walk(dir, name) {
  const children = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const folder = walk(full, entry.name);
      if (folder.children.length) children.push(folder);
    } else if (entry.name.toLowerCase().endsWith(".md")) {
      children.push({
        type: "file",
        name: entry.name.replace(/\.md$/i, ""),
        content: clean(fs.readFileSync(full, "utf8")),
      });
    }
  }
  children.sort((a, b) =>
    a.type !== b.type ? (a.type === "folder" ? -1 : 1) : a.name.localeCompare(b.name, undefined, { numeric: true })
  );
  return { type: "folder", name, children };
}

fs.mkdirSync(outDir, { recursive: true });
const tree = fs.existsSync(notesDir) ? walk(notesDir, "notes") : { type: "folder", name: "notes", children: [] };
fs.writeFileSync(path.join(outDir, "notes.json"), JSON.stringify(tree));
console.log("notes.json written");
