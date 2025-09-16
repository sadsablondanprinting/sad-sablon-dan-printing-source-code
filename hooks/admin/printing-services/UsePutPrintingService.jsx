"use client";

import { use, useEffect } from "react";

import {
  UseGetPrintingServicesContext,
  InitialModalTextContext,
  PutPrintingServiceModalContext,
  PutPrintingServiceModalTextContext,
  UsePutPrintingServiceContext
} from "@/contexts/admin/printing-services/Context";

import createClient from "@/utils/supabase/client";

const UsePutPrintingService = () => {
  const { setUseGetPrintingServices } = use(UseGetPrintingServicesContext);
  const { initialModalText } = use(InitialModalTextContext);
  const { setPutPrintingServiceModal } = use(PutPrintingServiceModalContext);
  const { putPrintingServiceModalText, setPutPrintingServiceModalText } = use(
    PutPrintingServiceModalTextContext
  );
  const { usePutPrintingService, setUsePutPrintingService } = use(
    UsePutPrintingServiceContext
  );

  useEffect(() => {
    if (!usePutPrintingService) return;

    const effect = async () => {
      let response = "";
      const updatedImage = [];

      const supabase = createClient();

      const { uuid, name, images, description, price, availability } =
        putPrintingServiceModalText;

      const { data } = await supabase
        .from("printing_services")
        .select("*")
        .eq("uuid", uuid)
        .limit(1)
        .single();

      for (const [index, image] of images.entries()) {
        if (!image.file) {
          updatedImage.push(data.images[index]);

          setUsePutPrintingService(false);

          continue;
        }

        response = await supabase.storage
          .from("sad-sablon-dan-printing-bucket")
          .remove(
            `images/printing-services/${data.images[index]?.title
              .replace(/\s+/g, "-")
              .toLowerCase()}`
          );

        if (response.error || response.status < 200 || response.status >= 300) {
          console.error(response.error.message);

          setUsePutPrintingService(false);

          return;
        }

        const arrayBuffer = await image.file.arrayBuffer();
        const buffer = new Uint8Array(arrayBuffer);

        response = await supabase.storage
          .from("sad-sablon-dan-printing-bucket")
          .upload(
            `images/printing-services/${image.title
              .replace(/\s+/g, "-")
              .toLowerCase()}`,
            buffer,
            {
              contentType: image.file.type,
              upsert: true
            }
          );

        if (response.error || response.status < 200 || response.status >= 300) {
          console.error(response.error.message);

          setUsePutPrintingService(false);

          return;
        }

        updatedImage.splice(index, 0, {
          title: image.title.replace(/\s+/g, "-").toLowerCase(),
          url: `${process.env.NEXT_PUBLIC_SUPABASE_STORAGE}/${response.data.fullPath}`
        });
      }

      if (updatedImage.length === 0) {
        response = await supabase
          .from("printing_services")
          .update({
            name,
            description,
            price,
            availability,
            updated_at: new Date()
          })
          .eq("uuid", uuid);
      } else {
        response = await supabase
          .from("printing_services")
          .update({
            name,
            images: updatedImage,
            description,
            price,
            availability,
            updated_at: new Date()
          })
          .eq("uuid", uuid);
      }

      if (response.error || response.status < 200 || response.status >= 300) {
        console.error(response.error.message);

        setUsePutPrintingService(false);

        return;
      }

      setUseGetPrintingServices(true);

      setPutPrintingServiceModalText(initialModalText);
      document.querySelector("#put-image-0").value = "";

      setPutPrintingServiceModal(false);

      setUsePutPrintingService(false);

      return;
    };
    effect();

    return () => {};
  }, [usePutPrintingService]);
};

export default UsePutPrintingService;
