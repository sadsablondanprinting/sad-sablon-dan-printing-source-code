"use client";

import { use, useEffect } from "react";

import {
  UseGetPrintingServicesContext,
  InitialModalTextContext,
  PostPrintingServiceModalContext,
  PostPrintingServiceModalTextContext,
  UsePostPrintingServiceContext,
} from "@/contexts/admin/printing-services/Context";

import createClient from "@/utils/supabase/client";

const UsePostPrintingService = () => {
  const { setUseGetPrintingServices } = use(UseGetPrintingServicesContext);
  const { initialModalText } = use(InitialModalTextContext);
  const { postPrintingServiceModal, setPostPrintingServiceModal } = use(
    PostPrintingServiceModalContext
  );
  const { postPrintingServiceModalText, setPostPrintingServiceModalText } = use(
    PostPrintingServiceModalTextContext
  );
  const { usePostPrintingService, setUsePostPrintingService } = use(
    UsePostPrintingServiceContext
  );

  useEffect(() => {
    setPostPrintingServiceModalText(initialModalText);
    document.querySelector("#post-image-0").value = "";
  }, [postPrintingServiceModal]);

  useEffect(() => {
    if (!usePostPrintingService) return;

    const effect = async () => {
      let response = "";
      const updatedImage = [];

      const supabase = createClient();

      const { name, images, description, price, availability } =
        postPrintingServiceModalText;

      for (const image of images) {
        if (!image.file) {
          setUsePostPrintingService(false);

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
              upsert: true,
            }
          );

        if (response.error || response.status < 200 || response.status >= 300) {
          console.error(response.error.message);

          setUsePostPrintingService(false);

          return;
        }

        updatedImage.push({
          title: image.title.replace(/\s+/g, "-").toLowerCase(),
          url: `${process.env.NEXT_PUBLIC_SUPABASE_STORAGE}/${response.data.fullPath}`,
        });
      }

      response = await supabase.from("printing_services").insert({
        name,
        images: updatedImage,
        description,
        price,
        availability,
        created_at: new Date(),
        updated_at: new Date(),
      });

      if (response.error || response.status < 200 || response.status >= 300) {
        console.error(response.error.message);

        setUsePostPrintingService(false);

        return;
      }

      setUseGetPrintingServices(true);

      setPostPrintingServiceModalText(initialModalText);
      document.querySelector("#post-image-0").value = "";

      setPostPrintingServiceModal(false);

      setUsePostPrintingService(false);

      return;
    };
    effect();

    return () => {};
  }, [usePostPrintingService]);
};

export default UsePostPrintingService;
