interface RichTextNode {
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
  format?: string;
}

interface RepeatableContentItem {
  id: number;
  content: RichTextNode[];
}

interface ContentSectionProps {
  section_title: string;
  content?: RichTextNode[];
  repeatable_content?: RepeatableContentItem[];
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

function renderRichTextNode(node: RichTextNode, index: number) {
  if (node.type === "paragraph" && node.children) {
    const textNodes = node.children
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
        <div key={index} className="mb-3">
          <p className="text-gray-700 leading-relaxed flex items-start">
            <span className="text-gray-900 me-2">■</span>
            <span>{textNodes}</span>
          </p>
        </div>
      );
    }
  }

  if (node.type === "list" && node.children) {
    const listItems = node.children.filter(
      (child) => typeof child === "object" && child.type === "list-item"
    );

    if (listItems.length > 0) {
      return (
        <div key={index} className="ms-8 mb-3">
          {listItems.map((listItem, listIndex) => {
            if (
              typeof listItem === "object" &&
              "children" in listItem &&
              listItem.children
            ) {
              const itemTextNodes = listItem.children
                .filter((child) => child.type === "text")
                .map((node, nodeIndex) =>
                  renderTextNode(
                    node as { text: string; type: string; bold?: boolean },
                    nodeIndex
                  )
                )
                .filter(Boolean);

              if (itemTextNodes.length > 0) {
                return (
                  <p
                    key={listIndex}
                    className="text-gray-700 leading-relaxed flex items-start mb-1"
                  >
                    <span className="text-gray-900 me-2 mt-1">-</span>
                    <span>{itemTextNodes}</span>
                  </p>
                );
              }
            }
            return null;
          })}
        </div>
      );
    }
  }

  if (node.type === "subheading" && node.children) {
    const textNodes = node.children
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
        <div key={index} className="ms-4 mb-2 mt-3">
          <p className="text-gray-700 leading-relaxed">{textNodes}</p>
        </div>
      );
    }
  }

  return null;
}

export default function ContentSection({
  section_title,
  content,
  repeatable_content,
}: ContentSectionProps) {
  const itemsToRender =
    repeatable_content || (content ? [{ id: 0, content }] : []);

  if (itemsToRender.length === 0) {
    return (
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {section_title}
        </h2>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">{section_title}</h2>
      {itemsToRender.map((item) => (
        <div
          key={item.id}
          className="ms-4 border-s-2 ps-4 mb-4"
          style={{ borderColor: "rgba(217, 217, 217, 0.61)" }}
        >
          {item.content.map((node, index) => renderRichTextNode(node, index))}
        </div>
      ))}
    </div>
  );
}
