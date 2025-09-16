"use client";

import { useState } from "react";

import {
  PrintingServicesContext,
  UseGetPrintingServicesContext,
} from "@/contexts/home/printing-services/Context";

const ContextProvider = ({ children }) => {
  const [printingServices, setPrintingServices] = useState([]);

  const [useGetPrintingServices, setUseGetPrintingServices] = useState(false);

  return (
    <PrintingServicesContext value={{ printingServices, setPrintingServices }}>
      <UseGetPrintingServicesContext
        value={{ useGetPrintingServices, setUseGetPrintingServices }}
      >
        {children}
      </UseGetPrintingServicesContext>
    </PrintingServicesContext>
  );
};

export default ContextProvider;
