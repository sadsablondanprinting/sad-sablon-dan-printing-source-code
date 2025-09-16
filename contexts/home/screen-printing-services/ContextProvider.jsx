"use client";

import { useState } from "react";

import {
  ScreenPrintingServicesContext,
  UseGetScreenPrintingServicesContext,
} from "@/contexts/home/screen-printing-services/Context";

const ContextProvider = ({ children }) => {
  const [screenPrintingServices, setScreenPrintingServices] = useState([]);

  const [useGetScreenPrintingServices, setUseGetScreenPrintingServices] =
    useState(false);

  return (
    <ScreenPrintingServicesContext
      value={{ screenPrintingServices, setScreenPrintingServices }}
    >
      <UseGetScreenPrintingServicesContext
        value={{
          useGetScreenPrintingServices,
          setUseGetScreenPrintingServices,
        }}
      >
        {children}
      </UseGetScreenPrintingServicesContext>
    </ScreenPrintingServicesContext>
  );
};

export default ContextProvider;
