/**
 * Sätteri hast plugin: turns `![alt](src "caption")` into a captioned figure.
 * Any image with a title is wrapped; the alt text becomes the caption.
 */
export function figureCaptions() {
  return {
    name: "figure-captions",
    element: {
      filter: ["img"],
      visit(node, ctx) {
        const { src, alt, title } = node.properties ?? {};
        if (!title) return;
        ctx.replaceNode(node, {
          type: "element",
          tagName: "figure",
          properties: {
            className: ["my-8 w-fit max-w-full rounded-xs border-4"],
          },
          children: [
            {
              type: "element",
              tagName: "img",
              properties: {
                alt,
                className: ["m-0! rounded-none! border-none!"],
                src,
              },
              children: [],
            },
            {
              type: "element",
              tagName: "figcaption",
              properties: {
                className: [
                  "uppercase-forms bg-white/90 p-1 pt-2 text-xs text-balance text-black/70 contain-inline-size",
                ],
              },
              children: [{ type: "text", value: alt ?? "" }],
            },
          ],
        });
      },
    },
  };
}
