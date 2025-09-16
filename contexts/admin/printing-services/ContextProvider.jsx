"use client";

import { useState } from "react";

import {
  PrintingServicesContext,
  UseGetPrintingServicesContext,
  InitialModalTextContext,
  PostPrintingServiceModalContext,
  PostPrintingServiceModalTextContext,
  UsePostPrintingServiceContext,
  PutPrintingServiceModalContext,
  PutPrintingServiceModalTextContext,
  UsePutPrintingServiceContext,
  DeletePrintingServiceModalContext,
  DeletePrintingServiceModalTextContext,
  UseDeletePrintingServiceContext,
} from "@/contexts/admin/printing-services/Context";

const ContextProvider = ({ children }) => {
  const [printingServices, setPrintingServices] = useState([]);

  const [useGetPrintingServices, setUseGetPrintingServices] = useState(false);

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

  const [postPrintingServiceModal, setPostPrintingServiceModal] =
    useState(false);
  const [postPrintingServiceModalText, setPostPrintingServiceModalText] =
    useState(initialModalText);
  const [usePostPrintingService, setUsePostPrintingService] = useState(false);

  const [putPrintingServiceModal, setPutPrintingServiceModal] = useState(false);
  const [putPrintingServiceModalText, setPutPrintingServiceModalText] =
    useState(initialModalText);
  const [usePutPrintingService, setUsePutPrintingService] = useState(false);

  const [deletePrintingServiceModal, setDeletePrintingServiceModal] =
    useState(false);
  const [deletePrintingServiceModalText, setDeletePrintingServiceModalText] =
    useState(initialModalText);
  const [useDeletePrintingService, setUseDeletePrintingService] =
    useState(false);

  return (
    <PrintingServicesContext value={{ printingServices, setPrintingServices }}>
      <UseGetPrintingServicesContext
        value={{ useGetPrintingServices, setUseGetPrintingServices }}
      >
        <InitialModalTextContext value={{ initialModalText }}>
          <PostPrintingServiceModalContext
            value={{ postPrintingServiceModal, setPostPrintingServiceModal }}
          >
            <PostPrintingServiceModalTextContext
              value={{
                postPrintingServiceModalText,
                setPostPrintingServiceModalText,
              }}
            >
              <UsePostPrintingServiceContext
                value={{ usePostPrintingService, setUsePostPrintingService }}
              >
                <PutPrintingServiceModalContext
                  value={{
                    putPrintingServiceModal,
                    setPutPrintingServiceModal,
                  }}
                >
                  <PutPrintingServiceModalTextContext
                    value={{
                      putPrintingServiceModalText,
                      setPutPrintingServiceModalText,
                    }}
                  >
                    <UsePutPrintingServiceContext
                      value={{
                        usePutPrintingService,
                        setUsePutPrintingService,
                      }}
                    >
                      <DeletePrintingServiceModalContext
                        value={{
                          deletePrintingServiceModal,
                          setDeletePrintingServiceModal,
                        }}
                      >
                        <DeletePrintingServiceModalTextContext
                          value={{
                            deletePrintingServiceModalText,
                            setDeletePrintingServiceModalText,
                          }}
                        >
                          <UseDeletePrintingServiceContext
                            value={{
                              useDeletePrintingService,
                              setUseDeletePrintingService,
                            }}
                          >
                            {children}
                          </UseDeletePrintingServiceContext>
                        </DeletePrintingServiceModalTextContext>
                      </DeletePrintingServiceModalContext>
                    </UsePutPrintingServiceContext>
                  </PutPrintingServiceModalTextContext>
                </PutPrintingServiceModalContext>
              </UsePostPrintingServiceContext>
            </PostPrintingServiceModalTextContext>
          </PostPrintingServiceModalContext>
        </InitialModalTextContext>
      </UseGetPrintingServicesContext>
    </PrintingServicesContext>
  );
};

export default ContextProvider;
