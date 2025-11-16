import strapiClient from "@/api/strapi";
import { ServiceItem, ServicesResponse } from "@/api/types";
import { useLocale } from "next-intl";
import { useCallback, useEffect, useState } from "react";

export const useServices = () => {
  const locale = useLocale();
  const [services, setServices] = useState<ServiceItem[]>([]);

  const fetchServices = useCallback(async () => {
    const response = (await strapiClient.collection("services").find({
      filters: {
        locale: {
          $eq: locale,
        },
      },
    })) as ServicesResponse;

    setServices(response.data);
  }, [locale]);

  useEffect(() => {
    if (locale) {
      setTimeout(() => {
        fetchServices();
      }, 0);
    }
  }, [locale, fetchServices]);

  return services;
};
