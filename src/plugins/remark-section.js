
import { visit } from "unist-util-visit";

export default function remarkSection() {
  return (tree) => {
    visit(tree, "containerDirective", (node) => {
      if (node.name !== "section") return;

      const attributes = Object.entries(node.attributes || {}).map(
        ([name, value]) => ({
          type: "mdxJsxAttribute",
          name,
          value: value === null ? null : String(value),
        })
      );

      Object.assign(node, {
        type: "mdxJsxFlowElement",
        name: "Section",
        attributes,
      });
    });
  };
}
