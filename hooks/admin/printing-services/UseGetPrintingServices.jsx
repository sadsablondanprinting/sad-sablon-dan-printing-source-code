"use client";

import { use, useEffect } from "react";

import {
  PrintingServicesContext,
  UseGetPrintingServicesContext,
} from "@/contexts/admin/printing-services/Context";

import createClient from "@/utils/supabase/client";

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

      setPrintingServices(response.data);

      setUseGetPrintingServices(false);

      return;
    };
    effect();

    return () => {};
  }, [useGetPrintingServices]);
};

export default UseGetPrintingServices;
