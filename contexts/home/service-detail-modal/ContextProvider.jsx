"use client";

import { useState } from "react";

import {
  ServiceDetailModalContext,
  InitialModalTextContext,
  ServiceDetailModalTextContext,
  CurrentImageModalContext,
} from "@/contexts/home/service-detail-modal/Context";

const ContextProvider = ({ children }) => {
  const initialModalText = {
    uuid: "",
    name: "",
    images: [
      {
        title: "",
        url: "",
      },
    ],
    description: "",
    price: 0,
    availability: false,
    created_at: "",
    updated_at: "",
  };

  const [serviceDetailModal, setServiceDetailModal] = useState(false);
  const [serviceDetailModalText, setServiceDetailModalText] =
    useState(initialModalText);
  const [currentImageModal, setCurrentImageModal] = useState(0);

  return (
    <ServiceDetailModalContext
      value={{ serviceDetailModal, setServiceDetailModal }}
    >
      <InitialModalTextContext value={{ initialModalText }}>
        <ServiceDetailModalTextContext
          value={{
            serviceDetailModalText,
            setServiceDetailModalText,
          }}
        >
          <CurrentImageModalContext
            value={{ currentImageModal, setCurrentImageModal }}
          >
            {children}
          </CurrentImageModalContext>
        </ServiceDetailModalTextContext>
      </InitialModalTextContext>
    </ServiceDetailModalContext>
  );
};

export default ContextProvider;
