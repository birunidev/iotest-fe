interface BasicContentProps {
  content: Array<{
    type: string;
    children?: Array<
      | {
          text: string;
          type: string;
          bold?: boolean;
        }
      | {
          type: string;
          children?: Array<{
            text: string;
            type: string;
            bold?: boolean;
          }>;
        }
    >;
  }>;
}

function renderTextNode(
  node: { text: string; type: string; bold?: boolean },
  index: number
) {
  if (node.type === "text") {
    return node.bold ? (
      <strong key={index}>{node.text}</strong>
    ) : (
      <span key={index}>{node.text}</span>
    );
  }
  return null;
}

export default function BasicContent({ content }: BasicContentProps) {
  return (
    <div className="mb-6">
      {content.map((item, index) => {
        if (item.type === "paragraph" && item.children) {
          const textNodes = item.children
            .filter((child) => child.type === "text")
            .map((node, nodeIndex) =>
              renderTextNode(
                node as { text: string; type: string; bold?: boolean },
                nodeIndex
              )
            )
            .filter(Boolean);

          if (textNodes.length > 0) {
            return (
              <p key={index} className="text-gray-700 leading-relaxed mb-4">
                {textNodes}
              </p>
            );
          }
        }
        return null;
      })}
    </div>
  );
}
