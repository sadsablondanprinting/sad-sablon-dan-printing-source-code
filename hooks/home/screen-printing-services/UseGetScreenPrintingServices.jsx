"use client";

import { use, useEffect } from "react";

import {
  ScreenPrintingServicesContext,
  UseGetScreenPrintingServicesContext,
} from "@/contexts/home/screen-printing-services/Context";

import createClient from "@/utils/supabase/client";
import formattedAsiaJakartaTime from "@/utils/time/formattedAsiaJakartaTime.mjs";

const UseGetScreenPrintingServices = () => {
  const { setScreenPrintingServices } = use(ScreenPrintingServicesContext);
  const { useGetScreenPrintingServices, setUseGetScreenPrintingServices } = use(
    UseGetScreenPrintingServicesContext
  );

  useEffect(() => {
    setUseGetScreenPrintingServices(true);

    return () => {};
  }, []);

  useEffect(() => {
    if (!useGetScreenPrintingServices) return;

    const effect = async () => {
      const supabase = createClient();

      const response = await supabase
        .from("screen_printing_services")
        .select("*");

      if (response.error || response.status < 200 || response.status >= 300) {
        console.error(response.error.message);

        setUseGetScreenPrintingServices(false);

        return;
      }

      if (!localStorage.getItem("screen_printing_services")) {
        localStorage.setItem(
          "screen_printing_services",
          JSON.stringify(response.data) || "[]"
        );
      }

      const localStorageServices = JSON.parse(
        localStorage.getItem("screen_printing_services")
      );

      const itemsToBuy = localStorageServices.filter((data) => data.checked);

      const newItems = response.data.map((previousData) => ({
        ...previousData,
        checked: false,
        quantity_to_buy: 0,
        service_type: "screen_printing_services",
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

      localStorage.setItem(
        "screen_printing_services",
        JSON.stringify(newItems)
      );

      setScreenPrintingServices(newItems);

      setUseGetScreenPrintingServices(false);

      return;
    };
    effect();

    return () => {};
  }, [useGetScreenPrintingServices]);
};

export default UseGetScreenPrintingServices;
