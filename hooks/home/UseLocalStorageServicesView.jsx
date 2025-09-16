"use client";

import { use, useEffect } from "react";

import {
  LocalStorageServicesViewContext,
  UseGetLocalStorageServicesViewContext,
} from "@/contexts/home/local-storage/Context";

const UseLocalStorageServices = () => {
  const { useGetLocalStorageServicesView, setUseGetLocalStorageServicesView } =
    use(UseGetLocalStorageServicesViewContext);
  const { setLocalStorageServicesView } = use(LocalStorageServicesViewContext);

  useEffect(() => {
    setUseGetLocalStorageServicesView(true);
  }, []);

  useEffect(() => {
    if (!useGetLocalStorageServicesView) return;

    const effect = () => {
      const printing_services_view =
        JSON.parse(localStorage.getItem("printing_services_view")) || "few";
      const screen_printing_services_view =
        JSON.parse(localStorage.getItem("screen_printing_services_view")) ||
        "few";

      setLocalStorageServicesView((previousData) => ({
        ...previousData,
        printing_services_view,
        screen_printing_services_view,
      }));

      setUseGetLocalStorageServicesView(false);
    };
    effect();
  }, [useGetLocalStorageServicesView]);
};

export default UseLocalStorageServices;
