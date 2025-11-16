import strapiClient from "./strapi";

export interface SubscriberData {
  email: string;
  subscribed_at: string;
  locale: string;
  localizations?: (string | number)[];
}

export interface SubscriberResponse {
  data: SubscriberData;
}

export interface SubscribersResponse {
  data: SubscriberData[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

/**
 * Check if an email already exists in subscribers
 */
export async function checkEmailExists(email: string): Promise<boolean> {
  try {
    const response = (await strapiClient.collection("subscribers").find({
      filters: {
        email: {
          $eq: email,
        },
      },
      pagination: {
        page: 1,
        pageSize: 1,
      },
    })) as unknown as SubscribersResponse;

    return response.data && response.data.length > 0;
  } catch (error) {
    console.error("Error checking email existence:", error);
    throw error;
  }
}

/**
 * Create a new subscriber
 */
export async function createSubscriber(
  email: string,
  locale: string
): Promise<SubscriberResponse> {
  try {
    // Strapi client handles the 'data' wrapper internally, so pass fields directly
    const response = (await strapiClient.collection("subscribers").create({
      email,
      locale,
      subscribed_at: new Date().toISOString(),
    })) as unknown as SubscriberResponse;

    return response;
  } catch (error) {
    console.error("Error creating subscriber:", error);
    throw error;
  }
}

/**
 * Subscribe an email - checks if exists first, then creates if not
 */
export async function subscribeEmail(
  email: string,
  locale: string
): Promise<{ success: boolean; message?: string }> {
  try {
    const exists = await checkEmailExists(email);

    if (exists) {
      return {
        success: false,
        message: "This email is already subscribed",
      };
    }

    await createSubscriber(email, locale);

    return {
      success: true,
      message: "Successfully subscribed!",
    };
  } catch (error) {
    console.error("Error subscribing email:", error);
    return {
      success: false,
      message: "An error occurred. Please try again later.",
    };
  }
}
