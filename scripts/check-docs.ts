// Checks that every relative Markdown link in docs/ points to an existing file and heading.
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const DOCS_DIR = resolve(import.meta.dirname, "../docs");

function markdownFiles(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) return markdownFiles(path);
        return entry.name.endsWith(".md") ? [path] : [];
    });
}

// GitHub's heading anchors: lowercase, punctuation dropped, spaces to hyphens, repeats suffixed.
function anchorsOf(markdown: string): Set<string> {
    const anchors = new Set<string>();
    const seen = new Map<string, number>();
    let inCode = false;
    for (const line of markdown.split("\n")) {
        if (line.startsWith("```")) inCode = !inCode;
        const heading = inCode ? undefined : line.match(/^#{1,6} (.+)$/u)?.[1];
        if (heading === undefined) continue;
        const base = heading
            .toLowerCase()
            .replaceAll(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "")
            .replaceAll(" ", "-");
        const count = seen.get(base) ?? 0;
        seen.set(base, count + 1);
        anchors.add(count === 0 ? base : `${base}-${count}`);
    }
    return anchors;
}

const files = markdownFiles(DOCS_DIR);
const anchorsByFile = new Map(files.map((file) => [file, anchorsOf(readFileSync(file, "utf8"))]));
const problems: string[] = [];

for (const file of files) {
    const text = readFileSync(file, "utf8");
    for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/gu)) {
        if (/^[a-z]+:/u.test(target)) continue;
        const [path, anchor] = target.split("#");
        const targetFile = path ? resolve(dirname(file), path) : file;
        const anchors = anchorsByFile.get(targetFile);
        const where = relative(DOCS_DIR, file);
        if (!anchors) {
            if (path.endsWith(".md")) problems.push(`${where}: missing file ${target}`);
            continue;
        }
        if (anchor && !anchors.has(decodeURIComponent(anchor)))
            problems.push(`${where}: missing heading ${target}`);
    }
}

if (problems.length > 0) {
    console.error(problems.join("\n"));
    process.exit(1);
}
process.stdout.write(`docs: ${files.length} files, links ok\n`);
