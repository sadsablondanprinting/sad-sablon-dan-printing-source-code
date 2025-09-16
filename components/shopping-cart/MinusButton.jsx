"use client";

import { use } from "react";

import { UseGetPrintingServicesContext } from "@/contexts/home/printing-services/Context";
import { UseGetScreenPrintingServicesContext } from "@/contexts/home/screen-printing-services/Context";

import Minus from "@/components/svg/Minus";

const MinusButton = ({ item }) => {
  const { setUseGetPrintingServices } = use(UseGetPrintingServicesContext);
  const { setUseGetScreenPrintingServices } = use(
    UseGetScreenPrintingServicesContext
  );

  return (
    <button
      className="cursor-pointer"
      type="button"
      onClick={() => {
        const serviceType = [
          ...JSON.parse(localStorage.getItem(item.service_type)),
        ];

        serviceType.forEach((data) => {
          if (data.quantity_to_buy <= 0) return;

          if (data.uuid === item.uuid) data.quantity_to_buy -= 1;

          if (data.quantity_to_buy === 0) data.checked = false;
        });

        localStorage.setItem(item.service_type, JSON.stringify(serviceType));

        setUseGetPrintingServices(true);
        setUseGetScreenPrintingServices(true);
      }}
    >
      <Minus className="rounded-full p-2 bg-white" size={32} />
    </button>
  );
};

export default MinusButton;
