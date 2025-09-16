"use client";

import { use, useEffect } from "react";

import {
  ScreenPrintingServicesContext,
  UseGetScreenPrintingServicesContext,
} from "@/contexts/admin/screen-printing-services/Context";

import createClient from "@/utils/supabase/client";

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

      setScreenPrintingServices(response.data);

      setUseGetScreenPrintingServices(false);

      return;
    };
    effect();

    return () => {};
  }, [useGetScreenPrintingServices]);
};

export default UseGetScreenPrintingServices;
