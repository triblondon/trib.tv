/** Markdown markers and paper sections for article asides. */

import type { RehypePlugin, RemarkPlugin } from "@astrojs/markdown-remark";
import type { Element, RootContent } from "hast";
import type {} from "mdast-util-mdx";
import { visit } from "unist-util-visit";

const asideTypes = new Map([
    ["WARNING:", "Warning"],
    ["INFO:", "Info"],
    ["HINT:", "Hint"],
]);

const asideClass = "article-aside";

/** Convert marked blockquotes to asides and keep their Markdown children. */
export const remarkAside: RemarkPlugin = () => (tree) => {
    visit(tree, "blockquote", (node) => {
        const [paragraph] = node.children;
        if (paragraph?.type !== "paragraph") return;

        const [prefix, ...content] = paragraph.children;
        if (prefix?.type !== "strong" || prefix.children.length !== 1) return;

        const [marker] = prefix.children;
        if (marker?.type !== "text") return;
        const label = asideTypes.get(marker.value);
        if (!label) return;

        node.data = {
            ...node.data,
            hName: "aside",
            hProperties: { className: [asideClass, `aside-${label.toLowerCase()}`], ariaLabel: label },
        };

        const first = content[0];
        if (first?.type === "text") {
            first.value = first.value.trimStart();
            if (!first.value) content.shift();
        }

        const [title] = content;
        if (content.length === 0) {
            node.children.shift();
        } else if (content.length === 1 && title?.type === "strong" && node.children.length > 1) {
            paragraph.data = { ...paragraph.data, hName: "header", hProperties: { className: ["aside-title"] } };
            paragraph.children = title.children;
        } else {
            paragraph.children = content;
        }
    });
};

/** Identify a rendered aside from a Markdown marker. */
function isArticleAside(node: RootContent): boolean {
    return node.type === "element" && node.tagName === "aside"
        && Array.isArray(node.properties.className) && node.properties.className.includes(asideClass);
}

/** Group the paper on either side of each top-level aside. */
export const rehypeArticlePaper: RehypePlugin = () => (tree) => {
    if (!tree.children.some(isArticleAside)) return;

    const children: RootContent[] = [];
    let paper: Element | undefined;
    for (const child of tree.children) {
        // MDX imports and exports must stay at the root.
        if (child.type === "mdxjsEsm" || child.type === "doctype") {
            children.push(child);
        } else if (isArticleAside(child)) {
            children.push(child);
            paper = undefined;
        } else {
            if (!paper) {
                if (child.type === "text" && !child.value.trim()) continue;
                paper = { type: "element", tagName: "div", properties: { className: ["post-paper"] }, children: [] };
                children.push(paper);
            }
            paper.children.push(child);
        }
    }
    tree.children = children;
};
