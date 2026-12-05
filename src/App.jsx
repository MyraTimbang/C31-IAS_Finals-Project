import { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FileText, Folder, FolderOpen, ChevronLeft, Github, Linkedin } from "lucide-react";
import tree from "./generated/notes.json";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const PROFILE = {
  name: "Myra Timbang",
  section: "3BSIT-1",
  github: "https://github.com/MyraTimbang",
  linkedin: "https://www.linkedin.com/in/myra-timbang",
};

// flat list of every note, used to resolve [[wikilinks]]
function flatten(node, trail = [], out = []) {
  for (const c of node.children) {
    if (c.type === "folder") flatten(c, [...trail, c.name], out);
    else out.push({ ...c, trail });
  }
  return out;
}

function prepWikilinks(md) {
  return md.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target, alias) => {
    const t = target.split("#")[0].trim();
    return `[${(alias || target).trim()}](#wiki:${encodeURIComponent(t)})`;
  });
}

export default function App() {
  const [path, setPath] = useState([]); // folder names from root
  const [note, setNote] = useState(null);
  const [readmeOpen, setReadmeOpen] = useState(false);

  const allNotes = useMemo(() => flatten(tree), []);

  const folder = useMemo(() => {
    let cur = tree;
    for (const name of path) {
      const next = cur.children.find((c) => c.type === "folder" && c.name === name);
      if (!next) break;
      cur = next;
    }
    return cur;
  }, [path]);

  const openWiki = (target) => {
    const t = decodeURIComponent(target).toLowerCase();
    const found = allNotes.find((n) => n.name.toLowerCase() === t);
    if (found) setNote(found);
  };

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 py-10">
      {/* identity */}
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">{PROFILE.name}</h1>
        <p className="text-sm text-muted-foreground">{PROFILE.section} · BS Information Technology</p>
        <div className="mt-2 flex gap-4 text-sm">
          <a className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline" href={PROFILE.github} target="_blank" rel="noreferrer">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
        </div>
      </header>

      {/* readme "file" */}
      <section className="mb-8">
        <Button variant="outline" size="lg" className="w-full justify-start gap-3" onClick={() => setReadmeOpen(true)}>
          <FileText className="h-5 w-5" />
          README.md
        </Button>
      </section>

      {/* notes explorer */}
      <section>
        <h2 className="mb-2 text-sm font-medium text-muted-foreground">Notes</h2>
        <div className="rounded-lg border">
          <div className="flex items-center gap-2 border-b bg-muted px-3 py-2 text-sm">
            <Button variant="ghost" size="sm" className="h-7 px-2" disabled={!path.length} onClick={() => setPath(path.slice(0, -1))}>
              <ChevronLeft className="h-4 w-4" /> Back
            </Button>
            <nav className="flex flex-wrap items-center gap-1 font-mono text-xs">
              <button className="hover:underline" onClick={() => setPath([])}>~</button>
              {path.map((p, i) => (
                <span key={i} className="flex items-center gap-1">
                  <span>/</span>
                  <button className="hover:underline" onClick={() => setPath(path.slice(0, i + 1))}>{p}</button>
                </span>
              ))}
            </nav>
          </div>
          <ul className="divide-y">
            {folder.children.length === 0 && (
              <li className="px-3 py-6 text-center text-sm text-muted-foreground">This folder is empty.</li>
            )}
            {folder.children.map((c) =>
              c.type === "folder" ? (
                <li key={"d" + c.name}>
                  <button className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm hover:bg-accent" onClick={() => setPath([...path, c.name])}>
                    <Folder className="h-4 w-4 shrink-0" />
                    <span className="flex-1">{c.name}</span>
                    <span className="text-xs text-muted-foreground">{c.children.length} items</span>
                  </button>
                </li>
              ) : (
                <li key={"f" + c.name}>
                  <button className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm hover:bg-accent" onClick={() => setNote({ ...c, trail: path })}>
                    <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span>{c.name}.md</span>
                  </button>
                </li>
              )
            )}
          </ul>
        </div>
      </section>

      {/* note modal */}
      <Dialog open={!!note} onOpenChange={(o) => !o && setNote(null)}>
        <DialogContent>
          {note && (
            <>
              <DialogHeader>
                <DialogTitle>{note.name}</DialogTitle>
                <DialogDescription className="font-mono text-xs">
                  ~/{[...(note.trail || []), note.name + ".md"].join("/")}
                </DialogDescription>
              </DialogHeader>
              <div className="prose prose-sm max-w-none overflow-y-auto pr-2">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    a: ({ href, children }) =>
                      href?.startsWith("#wiki:") ? (
                        <button className="underline" onClick={() => openWiki(href.slice(6))}>{children}</button>
                      ) : (
                        <a href={href} target="_blank" rel="noreferrer">{children}</a>
                      ),
                  }}
                >
                  {prepWikilinks(note.content)}
                </ReactMarkdown>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* readme modal (placeholder) */}
      <Dialog open={readmeOpen} onOpenChange={setReadmeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>README.md</DialogTitle>
            <DialogDescription className="font-mono text-xs">~/README.md</DialogDescription>
          </DialogHeader>
          <div className="prose prose-sm max-w-none overflow-y-auto pr-2">
            <h2>PKS Publication &amp; Blog</h2>
            <p>Placeholder. The full README content goes here.</p>
            <ul>
              <li>What this indexing system is</li>
              <li>How it is organized</li>
              <li>How to navigate it</li>
            </ul>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
