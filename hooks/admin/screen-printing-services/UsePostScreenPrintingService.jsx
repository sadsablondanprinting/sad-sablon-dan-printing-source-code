"use client";

import { use, useEffect } from "react";

import {
  UseGetScreenPrintingServicesContext,
  InitialModalTextContext,
  PostScreenPrintingServiceModalContext,
  PostScreenPrintingServiceModalTextContext,
  UsePostScreenPrintingServiceContext,
} from "@/contexts/admin/screen-printing-services/Context";

import createClient from "@/utils/supabase/client";

const UsePostScreenPrintingService = () => {
  const { setUseGetScreenPrintingServices } = use(
    UseGetScreenPrintingServicesContext
  );
  const { initialModalText } = use(InitialModalTextContext);
  const { postScreenPrintingServiceModal, setPostScreenPrintingServiceModal } =
    use(PostScreenPrintingServiceModalContext);
  const {
    postScreenPrintingServiceModalText,
    setPostScreenPrintingServiceModalText,
  } = use(PostScreenPrintingServiceModalTextContext);
  const { usePostScreenPrintingService, setUsePostScreenPrintingService } = use(
    UsePostScreenPrintingServiceContext
  );

  useEffect(() => {
    setPostScreenPrintingServiceModalText(initialModalText);
    document.querySelector("#post-image-0").value = "";
  }, [postScreenPrintingServiceModal]);

  useEffect(() => {
    if (!usePostScreenPrintingService) return;

    const effect = async () => {
      let response = "";
      const updatedImage = [];

      const supabase = createClient();

      const { name, images, description, price, availability } =
        postScreenPrintingServiceModalText;

      for (const image of images) {
        if (!image.file) {
          setUsePostScreenPrintingService(false);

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
              upsert: true,
            }
          );

        if (response.error || response.status < 200 || response.status >= 300) {
          console.error(response.error.message);

          setUsePostScreenPrintingService(false);

          return;
        }

        updatedImage.push({
          title: image.title.replace(/\s+/g, "-").toLowerCase(),
          url: `${process.env.NEXT_PUBLIC_SUPABASE_STORAGE}/${response.data.fullPath}`,
        });
      }

      response = await supabase.from("screen_printing_services").insert({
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

        setUsePostScreenPrintingService(false);

        return;
      }

      setUseGetScreenPrintingServices(true);

      setPostScreenPrintingServiceModalText(initialModalText);
      document.querySelector("#post-image-0").value = "";

      setPostScreenPrintingServiceModal(false);

      setUsePostScreenPrintingService(false);

      return;
    };
    effect();

    return () => {};
  }, [usePostScreenPrintingService]);
};

export default UsePostScreenPrintingService;
