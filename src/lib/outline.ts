// Découpe un texte Markdown selon ses titres (## et ###) pour pouvoir mettre
// l'année ou le niveau dans une colonne, et la liste correspondante en face.
export type Block = { title: string; body: string };
export type Group = Block & { children: Block[] };

function split(source: string, marker: string): { intro: string; blocks: Block[] } {
  const blocks: Block[] = [];
  const intro: string[] = [];
  for (const line of source.split("\n")) {
    if (line.startsWith(`${marker} `)) blocks.push({ title: line.slice(marker.length + 1).trim(), body: "" });
    else if (blocks.length > 0) blocks[blocks.length - 1].body += `${line}\n`;
    else intro.push(line);
  }
  return { intro: intro.join("\n").trim(), blocks };
}

export function outline(source: string): { intro: string; groups: Group[] } {
  const { intro, blocks } = split(source, "##");
  return {
    intro,
    groups: blocks.map(({ title, body }) => {
      const inner = split(body, "###");
      return { title, body: inner.intro, children: inner.blocks };
    }),
  };
}
