"use client";

import { use, useEffect } from "react";

import {
  UseGetScreenPrintingServicesContext,
  InitialModalTextContext,
  PutScreenPrintingServiceModalContext,
  PutScreenPrintingServiceModalTextContext,
  UsePutScreenPrintingServiceContext
} from "@/contexts/admin/screen-printing-services/Context";

import createClient from "@/utils/supabase/client";

const UsePutScreenPrintingService = () => {
  const { setUseGetScreenPrintingServices } = use(
    UseGetScreenPrintingServicesContext
  );
  const { initialModalText } = use(InitialModalTextContext);
  const { setPutScreenPrintingServiceModal } = use(
    PutScreenPrintingServiceModalContext
  );
  const {
    putScreenPrintingServiceModalText,
    setPutScreenPrintingServiceModalText
  } = use(PutScreenPrintingServiceModalTextContext);
  const { usePutScreenPrintingService, setUsePutScreenPrintingService } = use(
    UsePutScreenPrintingServiceContext
  );

  useEffect(() => {
    if (!usePutScreenPrintingService) return;

    const effect = async () => {
      let response = "";
      const updatedImage = [];

      const supabase = createClient();

      const { uuid, name, images, description, price, availability } =
        putScreenPrintingServiceModalText;

      const { data } = await supabase
        .from("screen_printing_services")
        .select("*")
        .eq("uuid", uuid)
        .limit(1)
        .single();

      for (const [index, image] of images.entries()) {
        if (!image.file) {
          updatedImage.push(data.images[index]);

          setUsePutScreenPrintingService(false);

          continue;
        }

        response = await supabase.storage
          .from("sad-sablon-dan-printing-bucket")
          .remove(
            `images/screen-printing-services/${data.images[index]?.title
              .replace(/\s+/g, "-")
              .toLowerCase()}`
          );

        if (response.error || response.status < 200 || response.status >= 300) {
          console.error(response.error.message);

          setUsePutScreenPrintingService(false);

          return;
        }

        const arrayBuffer = await image.file.arrayBuffer();
        const buffer = new Uint8Array(arrayBuffer);

        response = await supabase.storage
          .from("sad-sablon-dan-printing-bucket")
          .upload(
            `images/screen-printing-services/${image.title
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

          setUsePutScreenPrintingService(false);

          return;
        }

        updatedImage.splice(index, 0, {
          title: image.title.replace(/\s+/g, "-").toLowerCase(),
          url: `${process.env.NEXT_PUBLIC_SUPABASE_STORAGE}/${response.data.fullPath}`
        });
      }

      if (updatedImage.length === 0) {
        response = await supabase
          .from("screen_printing_services")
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
          .from("screen_printing_services")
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

        setUsePutScreenPrintingService(false);

        return;
      }

      setUseGetScreenPrintingServices(true);

      setPutScreenPrintingServiceModalText(initialModalText);
      document.querySelector("#put-image-0").value = "";

      setPutScreenPrintingServiceModal(false);

      setUsePutScreenPrintingService(false);

      return;
    };
    effect();

    return () => {};
  }, [usePutScreenPrintingService]);
};

export default UsePutScreenPrintingService;
