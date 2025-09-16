"use client";

import { use, useEffect } from "react";

import {
  PrintingServicesContext,
  UseGetPrintingServicesContext,
} from "@/contexts/home/printing-services/Context";

import createClient from "@/utils/supabase/client";
import formattedAsiaJakartaTime from "@/utils/time/formattedAsiaJakartaTime.mjs";

const UseGetPrintingServices = () => {
  const { setPrintingServices } = use(PrintingServicesContext);
  const { useGetPrintingServices, setUseGetPrintingServices } = use(
    UseGetPrintingServicesContext
  );

  useEffect(() => {
    setUseGetPrintingServices(true);

    return () => {};
  }, []);

  useEffect(() => {
    if (!useGetPrintingServices) return;

    const effect = async () => {
      const supabase = createClient();

      const response = await supabase.from("printing_services").select("*");

      if (response.error || response.status < 200 || response.status >= 300) {
        console.error(response.error.message);

        setUseGetPrintingServices(false);

        return;
      }

      if (!localStorage.getItem("printing_services")) {
        localStorage.setItem(
          "printing_services",
          JSON.stringify(response.data) || "[]"
        );
      }

      const localStorageServices = JSON.parse(
        localStorage.getItem("printing_services")
      );

      const itemsToBuy = localStorageServices.filter((data) => data.checked);

      const newItems = response.data.map((previousData) => ({
        ...previousData,
        checked: false,
        quantity_to_buy: 0,
        service_type: "printing_services",
      }));

      newItems.forEach((item, index) => {
        const matchedItem = itemsToBuy.find((itemToBuy) => {
          return item.uuid === itemToBuy.uuid && item.availability;
        });

        if (matchedItem) {
          newItems[index] = {
            ...item,
            checked: true,
            quantity_to_buy: matchedItem.quantity_to_buy,
            inserted_at: formattedAsiaJakartaTime({ param: new Date() }),
          };
        }
      });

      newItems.sort((a, b) =>
        a.name.toLowerCase().localeCompare(b.name.toLowerCase())
      );

      localStorage.setItem("printing_services", JSON.stringify(newItems));

      setPrintingServices(newItems);

      setUseGetPrintingServices(false);

      return;
    };
    effect();

    return () => {};
  }, [useGetPrintingServices]);
};

export default UseGetPrintingServices;
