"use client";

import { use, useEffect } from "react";

import {
  UseGetScreenPrintingServicesContext,
  InitialModalTextContext,
  DeleteScreenPrintingServiceModalContext,
  DeleteScreenPrintingServiceModalTextContext,
  UseDeleteScreenPrintingServiceContext,
} from "@/contexts/admin/screen-printing-services/Context";

import createClient from "@/utils/supabase/client";

const UseDeleteScreenPrintingService = () => {
  const { setUseGetScreenPrintingServices } = use(
    UseGetScreenPrintingServicesContext
  );
  const { initialModalText } = use(InitialModalTextContext);
  const { setDeleteScreenPrintingServiceModal } = use(
    DeleteScreenPrintingServiceModalContext
  );
  const {
    deleteScreenPrintingServiceModalText,
    setDeleteScreenPrintingServiceModalText,
  } = use(DeleteScreenPrintingServiceModalTextContext);
  const { useDeleteScreenPrintingService, setUseDeleteScreenPrintingService } =
    use(UseDeleteScreenPrintingServiceContext);

  useEffect(() => {
    if (!useDeleteScreenPrintingService) return;

    const effect = async () => {
      let response = "";

      const supabase = createClient();

      const { uuid, images } = deleteScreenPrintingServiceModalText;

      for (const image of images) {
        if (!image.title || !image.url) {
          setUseDeleteScreenPrintingService(false);

          continue;
        }

        response = await supabase.storage
          .from("sad-sablon-dan-printing-bucket")
          .remove(
            `images/screen-printing-services/${image.title
              .replace(/\s+/g, "-")
              .toLowerCase()}`
          );

        if (response.error || response.status < 200 || response.status >= 300) {
          console.error(response.error.message);

          setUseDeleteScreenPrintingService(false);

          return;
        }
      }

      response = await supabase
        .from("screen_printing_services")
        .delete()
        .eq("uuid", uuid);

      if (response.error || response.status < 200 || response.status >= 300) {
        console.error(response.error.message);

        setUseDeleteScreenPrintingService(false);

        return;
      }

      setUseGetScreenPrintingServices(true);

      setDeleteScreenPrintingServiceModalText(initialModalText);

      setDeleteScreenPrintingServiceModal(false);

      setUseDeleteScreenPrintingService(false);

      return;
    };
    effect();

    return () => {};
  }, [useDeleteScreenPrintingService]);
};

export default UseDeleteScreenPrintingService;
