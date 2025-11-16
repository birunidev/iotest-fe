interface BasicContentProps {
  content: Array<{
    type: string;
    children: Array<{
      text: string;
      type: string;
    }>;
  }>;
}

export default function BasicContent({ content }: BasicContentProps) {
  return (
    <div className="mb-6">
      {content.map((item, index) => {
        if (item.type === "paragraph") {
          return (
            <p key={index} className="text-gray-700 leading-relaxed mb-4">
              {item.children
                .filter((child) => child.type === "text")
                .map((child, childIndex) => (
                  <span key={childIndex}>{child.text}</span>
                ))}
            </p>
          );
        }
        return null;
      })}
    </div>
  );
}
