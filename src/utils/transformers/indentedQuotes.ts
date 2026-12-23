import type { Root } from "mdast";
import type { VFile } from "vfile";

/** This post uses tabs for its preface and verse. Keep Markdown code intact elsewhere. */
export function remarkIndentedQuotes() {
  return (tree: Root, file: VFile) => {
    if (file.stem !== "建安诗歌其二 赠白马王彪") return;

    const source = file.toString();
    tree.children = tree.children.map(node => {
      const start = node.position?.start.offset;
      if (node.type !== "code" || start == null || source[start] !== "\t") {
        return node;
      }
      return {
        type: "blockquote",
        children: [
          {
            type: "paragraph",
            children: [{ type: "text", value: node.value }],
          },
        ],
      };
    });
  };
}
