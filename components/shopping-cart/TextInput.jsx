"use client";

import { use } from "react";

import { UseGetPrintingServicesContext } from "@/contexts/home/printing-services/Context";
import { UseGetScreenPrintingServicesContext } from "@/contexts/home/screen-printing-services/Context";

const TextInput = ({ item }) => {
  const { setUseGetPrintingServices } = use(UseGetPrintingServicesContext);
  const { setUseGetScreenPrintingServices } = use(
    UseGetScreenPrintingServicesContext
  );

  return (
    <input
      className="w-10 text-lg"
      type="text"
      value={item.quantity_to_buy}
      onChange={(e) => {
        if (e.target.value > 1000) return;

        const serviceType = [
          ...JSON.parse(localStorage.getItem(item.service_type)),
        ];

        serviceType.forEach((data) => {
          if (data.uuid === item.uuid)
            data.quantity_to_buy = parseInt(e.target.value);

          if (data.quantity_to_buy === 0 || !data.quantity_to_buy)
            data.checked = false;
        });

        localStorage.setItem(item.service_type, JSON.stringify(serviceType));

        setUseGetPrintingServices(true);
        setUseGetScreenPrintingServices(true);
      }}
    />
  );
};

export default TextInput;
