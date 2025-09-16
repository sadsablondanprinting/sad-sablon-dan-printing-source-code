"use client";

import { use, useEffect } from "react";

import {
  UseGetPrintingServicesContext,
  InitialModalTextContext,
  DeletePrintingServiceModalContext,
  DeletePrintingServiceModalTextContext,
  UseDeletePrintingServiceContext,
} from "@/contexts/admin/printing-services/Context";

import createClient from "@/utils/supabase/client";

const UseDeletePrintingService = () => {
  const { setUseGetPrintingServices } = use(UseGetPrintingServicesContext);
  const { initialModalText } = use(InitialModalTextContext);
  const { setDeletePrintingServiceModal } = use(
    DeletePrintingServiceModalContext
  );
  const { deletePrintingServiceModalText, setDeletePrintingServiceModalText } =
    use(DeletePrintingServiceModalTextContext);
  const { useDeletePrintingService, setUseDeletePrintingService } = use(
    UseDeletePrintingServiceContext
  );

  useEffect(() => {
    if (!useDeletePrintingService) return;

    const effect = async () => {
      let response = "";

      const supabase = createClient();

      const { uuid, images } = deletePrintingServiceModalText;

      for (const image of images) {
        if (!image.title || !image.url) {
          setUseDeletePrintingService(false);

          continue;
        }

        response = await supabase.storage
          .from("sad-sablon-dan-printing-bucket")
          .remove(
            `images/printing-services/${image.title
              .replace(/\s+/g, "-")
              .toLowerCase()}`
          );

        if (response.error || response.status < 200 || response.status >= 300) {
          console.error(response.error.message);

          setUseDeletePrintingService(false);

          return;
        }
      }

      response = await supabase
        .from("printing_services")
        .delete()
        .eq("uuid", uuid);

      if (response.error || response.status < 200 || response.status >= 300) {
        console.error(response.error.message);

        setUseDeletePrintingService(false);

        return;
      }

      setUseGetPrintingServices(true);

      setDeletePrintingServiceModalText(initialModalText);

      setDeletePrintingServiceModal(false);

      setUseDeletePrintingService(false);

      return;
    };
    effect();

    return () => {};
  }, [useDeletePrintingService]);
};

export default UseDeletePrintingService;
