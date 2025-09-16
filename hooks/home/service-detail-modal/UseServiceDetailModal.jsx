"use client";

import { use, useEffect } from "react";

import {
  ServiceDetailModalContext,
  CurrentImageModalContext,
} from "@/contexts/home/service-detail-modal/Context";

const UseGetScreenPrintingServices = () => {
  const { serviceDetailModal } = use(ServiceDetailModalContext);
  const { setCurrentImageModal } = use(CurrentImageModalContext);

  useEffect(() => {
    if (!serviceDetailModal) return;

    const effect = async () => {
      document.body.style.overflowY = "hidden";

      setCurrentImageModal(0);
    };
    effect();

    return () => (document.body.style.overflowY = "auto");
  }, [serviceDetailModal]);
};

export default UseGetScreenPrintingServices;
