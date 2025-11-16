import BasicContent from "./BasicContent";
import ContentSection from "./ContentSection";

interface ContentItem {
  __component: string;
  id: number;
  content?: Array<{
    type: string;
    children?: Array<{
      text: string;
      type: string;
    }>;
    items?: string[];
  }>;
  section_title?: string;
}

interface ServicesContentProps {
  content: ContentItem[];
}

export default function ServicesContent({ content }: ServicesContentProps) {
  return (
    <div className="flex flex-col gap-6">
      {content.map((item) => {
        if (item.__component === "content.basic-content" && item.content) {
          // Filter content items that have children for BasicContent
          const validContent = item.content.filter(
            (c) => c.children && c.children.length > 0
          ) as Array<{
            type: string;
            children: Array<{
              text: string;
              type: string;
            }>;
          }>;
          if (validContent.length > 0) {
            return <BasicContent key={item.id} content={validContent} />;
          }
        }
        if (
          item.__component === "content.content-section" &&
          item.section_title
        ) {
          return (
            <ContentSection
              key={item.id}
              section_title={item.section_title}
              content={item.content}
            />
          );
        }
        return null;
      })}
    </div>
  );
}
