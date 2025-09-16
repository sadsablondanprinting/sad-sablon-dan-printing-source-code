"use client";

import { useState } from "react";

import {
  LocalStorageServicesViewContext,
  UseGetLocalStorageServicesViewContext,
} from "@/contexts/home/local-storage/Context";

const ContextProvider = ({ children }) => {
  const initialText = {
    printing_services_view: "",
    screen_printing_services_view: "",
  };

  const [localStorageServicesView, setLocalStorageServicesView] =
    useState(initialText);

  const [useGetLocalStorageServicesView, setUseGetLocalStorageServicesView] =
    useState(false);

  return (
    <LocalStorageServicesViewContext
      value={{ localStorageServicesView, setLocalStorageServicesView }}
    >
      <UseGetLocalStorageServicesViewContext
        value={{
          useGetLocalStorageServicesView,
          setUseGetLocalStorageServicesView,
        }}
      >
        {children}
      </UseGetLocalStorageServicesViewContext>
    </LocalStorageServicesViewContext>
  );
};

export default ContextProvider;
