"use client";

import { useState } from "react";

import {
  ScreenPrintingServicesContext,
  UseGetScreenPrintingServicesContext,
  InitialModalTextContext,
  PostScreenPrintingServiceModalContext,
  PostScreenPrintingServiceModalTextContext,
  UsePostScreenPrintingServiceContext,
  PutScreenPrintingServiceModalContext,
  PutScreenPrintingServiceModalTextContext,
  UsePutScreenPrintingServiceContext,
  DeleteScreenPrintingServiceModalContext,
  DeleteScreenPrintingServiceModalTextContext,
  UseDeleteScreenPrintingServiceContext,
} from "@/contexts/admin/screen-printing-services/Context";

const ContextProvider = ({ children }) => {
  const [screenPrintingServices, setScreenPrintingServices] = useState([]);

  const [useGetScreenPrintingServices, setUseGetScreenPrintingServices] =
    useState(false);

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

  const [postScreenPrintingServiceModal, setPostScreenPrintingServiceModal] =
    useState(false);
  const [
    postScreenPrintingServiceModalText,
    setPostScreenPrintingServiceModalText,
  ] = useState(initialModalText);
  const [usePostScreenPrintingService, setUsePostScreenPrintingService] =
    useState(false);

  const [putScreenPrintingServiceModal, setPutScreenPrintingServiceModal] =
    useState(false);
  const [
    putScreenPrintingServiceModalText,
    setPutScreenPrintingServiceModalText,
  ] = useState(initialModalText);
  const [usePutScreenPrintingService, setUsePutScreenPrintingService] =
    useState(false);

  const [
    deleteScreenPrintingServiceModal,
    setDeleteScreenPrintingServiceModal,
  ] = useState(false);
  const [
    deleteScreenPrintingServiceModalText,
    setDeleteScreenPrintingServiceModalText,
  ] = useState(initialModalText);
  const [useDeleteScreenPrintingService, setUseDeleteScreenPrintingService] =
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
        <InitialModalTextContext value={{ initialModalText }}>
          <PostScreenPrintingServiceModalContext
            value={{
              postScreenPrintingServiceModal,
              setPostScreenPrintingServiceModal,
            }}
          >
            <PostScreenPrintingServiceModalTextContext
              value={{
                postScreenPrintingServiceModalText,
                setPostScreenPrintingServiceModalText,
              }}
            >
              <UsePostScreenPrintingServiceContext
                value={{
                  usePostScreenPrintingService,
                  setUsePostScreenPrintingService,
                }}
              >
                <PutScreenPrintingServiceModalContext
                  value={{
                    putScreenPrintingServiceModal,
                    setPutScreenPrintingServiceModal,
                  }}
                >
                  <PutScreenPrintingServiceModalTextContext
                    value={{
                      putScreenPrintingServiceModalText,
                      setPutScreenPrintingServiceModalText,
                    }}
                  >
                    <UsePutScreenPrintingServiceContext
                      value={{
                        usePutScreenPrintingService,
                        setUsePutScreenPrintingService,
                      }}
                    >
                      <DeleteScreenPrintingServiceModalContext
                        value={{
                          deleteScreenPrintingServiceModal,
                          setDeleteScreenPrintingServiceModal,
                        }}
                      >
                        <DeleteScreenPrintingServiceModalTextContext
                          value={{
                            deleteScreenPrintingServiceModalText,
                            setDeleteScreenPrintingServiceModalText,
                          }}
                        >
                          <UseDeleteScreenPrintingServiceContext
                            value={{
                              useDeleteScreenPrintingService,
                              setUseDeleteScreenPrintingService,
                            }}
                          >
                            {children}
                          </UseDeleteScreenPrintingServiceContext>
                        </DeleteScreenPrintingServiceModalTextContext>
                      </DeleteScreenPrintingServiceModalContext>
                    </UsePutScreenPrintingServiceContext>
                  </PutScreenPrintingServiceModalTextContext>
                </PutScreenPrintingServiceModalContext>
              </UsePostScreenPrintingServiceContext>
            </PostScreenPrintingServiceModalTextContext>
          </PostScreenPrintingServiceModalContext>
        </InitialModalTextContext>
      </UseGetScreenPrintingServicesContext>
    </ScreenPrintingServicesContext>
  );
};

export default ContextProvider;
