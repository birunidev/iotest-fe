import { ServiceContentComponent } from "@/api/types";
import BasicContent from "./BasicContent";
import ContentSection from "./ContentSection";

interface ServicesContentProps {
  content: ServiceContentComponent[];
}

export default function ServicesContent({ content }: ServicesContentProps) {
  if (!content || content.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6">
      {content.map((item) => {
        if (item.__component === "content.basic-content") {
          if (
            "content" in item &&
            item.content &&
            Array.isArray(item.content)
          ) {
            const validContent = item.content.filter(
              (c) =>
                c.children && Array.isArray(c.children) && c.children.length > 0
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
        }

        if (item.__component === "content.content-section") {
          if ("section_title" in item && item.section_title) {
            return (
              <ContentSection
                key={item.id}
                section_title={item.section_title}
                content={"content" in item ? item.content : undefined}
                repeatable_content={
                  "repeatable_content" in item && item.repeatable_content
                    ? item.repeatable_content
                    : undefined
                }
              />
            );
          }
        }

        return null;
      })}
    </div>
  );
}
