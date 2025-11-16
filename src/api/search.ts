import strapiClient from "./strapi";
import {
  ServicesResponse,
  ServiceItem,
  ServiceContentComponent,
  ServiceRichTextNode,
} from "./types/service";
import { TeamMembersResponse, TeamMemberItem } from "./types/team";
import { SearchResult } from "@/components/search-section/types";

/**
 * Extract text from a ServiceRichTextNode
 */
function extractTextFromRichTextNode(node: ServiceRichTextNode): string {
  if (!node.children || !Array.isArray(node.children)) {
    return "";
  }

  return node.children
    .map((child) => {
      if (
        child.type === "text" &&
        "text" in child &&
        typeof child.text === "string"
      ) {
        return child.text;
      }
      if ("children" in child && Array.isArray(child.children)) {
        return child.children
          .map((nestedChild) =>
            nestedChild.type === "text" && "text" in nestedChild
              ? nestedChild.text
              : ""
          )
          .join(" ");
      }
      return "";
    })
    .filter((text) => text.length > 0)
    .join(" ");
}

/**
 * Extract text from service content dynamic zones
 */
function extractTextFromServiceContent(
  content: ServiceContentComponent[]
): string {
  if (!content || !Array.isArray(content)) {
    return "";
  }

  const textParts: string[] = [];

  content.forEach((component) => {
    if (component.__component === "content.basic-content") {
      if ("content" in component && component.content) {
        const text = component.content
          .map((node) => extractTextFromRichTextNode(node))
          .join(" ");
        if (text) textParts.push(text);
      }
    }

    if (component.__component === "content.content-section") {
      if ("content" in component && component.content) {
        const text = component.content
          .map((node) => extractTextFromRichTextNode(node))
          .join(" ");
        if (text) textParts.push(text);
      }

      if (
        "repeatable_content" in component &&
        component.repeatable_content &&
        Array.isArray(component.repeatable_content)
      ) {
        component.repeatable_content.forEach((item) => {
          if (item.content) {
            const text = item.content
              .map((node) => extractTextFromRichTextNode(node))
              .join(" ");
            if (text) textParts.push(text);
          }
        });
      }
    }
  });

  return textParts.join(" ").trim();
}

/**
 * Create a short description from extracted text
 */
function createShortDescription(text: string, maxLength: number = 150): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxLength) {
    return trimmed;
  }

  // Truncate at the last space before maxLength to avoid cutting words
  const truncated = trimmed.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(" ");

  if (lastSpace > 0) {
    return truncated.substring(0, lastSpace) + "...";
  }

  return truncated + "...";
}

/**
 * Search services by query
 */
export async function searchServices(
  query: string,
  locale: string,
  page: number = 1,
  limit: number = 3
): Promise<{
  data: SearchResult[];
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}> {
  try {
    const response = (await strapiClient.collection("services").find({
      filters: {
        locale: {
          $eq: locale,
        },
        $or: [
          {
            title: {
              $containsi: query,
            },
          },
        ],
      },
      populate: {
        content: {
          on: {
            "content.basic-content": {
              populate: "*",
            },
            "content.content-section": {
              populate: {
                repeatable_content: {
                  populate: "*",
                },
              },
            },
          },
        },
      },
      pagination: {
        page,
        pageSize: limit,
      },
    })) as ServicesResponse & {
      meta: {
        pagination: {
          page: number;
          pageSize: number;
          pageCount: number;
          total: number;
        };
      };
    };

    const data = response.data.map((service: ServiceItem) => {
      const fullText = extractTextFromServiceContent(service.content || []);

      const description =
        fullText.length > 0 ? createShortDescription(fullText) : service.title;

      return {
        id: service.id,
        title: service.title,
        description,
        type: "service" as const,
        slug: service.slug,
      };
    });

    return {
      data,
      pagination: response.meta?.pagination || {
        page,
        pageSize: limit,
        pageCount: 1,
        total: data.length,
      },
    };
  } catch (error) {
    console.error("Error searching services:", error);
    return {
      data: [],
      pagination: {
        page,
        pageSize: limit,
        pageCount: 0,
        total: 0,
      },
    };
  }
}

/**
 * Search team members by query
 */
export async function searchTeams(
  query: string,
  locale: string,
  page: number = 1,
  limit: number = 3
): Promise<{
  data: SearchResult[];
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}> {
  try {
    const response = (await strapiClient.collection("teams").find({
      filters: {
        locale: {
          $eq: locale,
        },
        $or: [
          {
            name: {
              $containsi: query,
            },
          },
          {
            position: {
              $containsi: query,
            },
          },
        ],
      },
      populate: "*",
      pagination: {
        page,
        pageSize: limit,
      },
    })) as TeamMembersResponse & {
      meta: {
        pagination: {
          page: number;
          pageSize: number;
          pageCount: number;
          total: number;
        };
      };
    };

    const data = response.data.map((member: TeamMemberItem) => ({
      id: member.id,
      title: member.name,
      description: member.position,
      type: "team" as const,
    }));

    return {
      data,
      pagination: response.meta?.pagination || {
        page,
        pageSize: limit,
        pageCount: 1,
        total: data.length,
      },
    };
  } catch (error) {
    console.error("Error searching teams:", error);
    return {
      data: [],
      pagination: {
        page,
        pageSize: limit,
        pageCount: 0,
        total: 0,
      },
    };
  }
}
