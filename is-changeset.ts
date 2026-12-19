// Files in `.changeset` that should not be considered as changesets.
// Should match `@changesets/read`.
const ignoredMdFiles = [/^README\.md$/i, "AGENTS.md", "CLAUDE.md", "GEMINI.md"];

export function isChangeset(filename: string) {
  // Match files in any `.changeset/` directory, e.g. `.changeset/foo.md` or
  // `gen2/.changeset/foo.md`. The bot previously only detected files whose
  // path started with `.changeset/`, so changesets in nested workspace
  // directories were silently ignored.
  const match = filename.match(/(?:^|\/)\.changeset\//);
  if (!match) return false;

  const file = filename.slice(match.index! + match[0].length);

  // Perform same check as `@changesets/read`
  return (
    !file.startsWith(".") &&
    file.endsWith(".md") &&
    !ignoredMdFiles.some((pattern) =>
      typeof pattern === "string" ? pattern === file : pattern.test(file),
    )
  );
}
