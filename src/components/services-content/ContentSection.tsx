interface ContentSectionProps {
  section_title: string;
  content?: Array<{
    type: string;
    children?: Array<{
      text: string;
      type: string;
    }>;
    items?: string[];
  }>;
}

export default function ContentSection({
  section_title,
  content,
}: ContentSectionProps) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">{section_title}</h2>
      {content && content.length > 0 && (
        <div
          className="ms-4 border-s-2 ps-4"
          style={{ borderColor: "rgba(217, 217, 217, 0.61)" }}
        >
          {content.map((item, index) => {
            if (item.type === "paragraph" && item.children) {
              return (
                <div key={index} className="mb-3">
                  <p className="text-gray-700 leading-relaxed flex items-start">
                    <span className="text-gray-900 me-2 mt-1">■</span>
                    <span>
                      {item.children
                        .filter((child) => child.type === "text")
                        .map((child, childIndex) => (
                          <span key={childIndex}>{child.text}</span>
                        ))}
                    </span>
                  </p>
                </div>
              );
            }
            if (item.type === "subheading" && item.children) {
              return (
                <div key={index} className="ms-4 mb-2 mt-3">
                  <p className="text-gray-700 leading-relaxed">
                    {item.children
                      .filter((child) => child.type === "text")
                      .map((child, childIndex) => (
                        <span key={childIndex}>{child.text}</span>
                      ))}
                  </p>
                </div>
              );
            }
            if (item.type === "list" && item.items) {
              return (
                <div key={index} className="ms-8 mb-3">
                  {item.items.map((listItem, listIndex) => (
                    <p
                      key={listIndex}
                      className="text-gray-700 leading-relaxed flex items-start mb-1"
                    >
                      <span className="text-gray-900 me-2 mt-1">-</span>
                      <span>{listItem}</span>
                    </p>
                  ))}
                </div>
              );
            }
            return null;
          })}
        </div>
      )}
    </div>
  );
}
