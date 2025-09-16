"use client";

import { use } from "react";

import { UseGetPrintingServicesContext } from "@/contexts/home/printing-services/Context";
import { UseGetScreenPrintingServicesContext } from "@/contexts/home/screen-printing-services/Context";
import {
  ServiceDetailModalContext,
  ServiceDetailModalTextContext,
} from "@/contexts/home/service-detail-modal/Context";
import { UseGetLocalStorageServicesViewContext } from "@/contexts/home/local-storage/Context";

import UseLocalStorageServicesView from "@/hooks/home/UseLocalStorageServicesView";

import ServiceDetailModal from "@/components/home/ServiceDetailModal";

import formatToRupiah from "@/utils/currency/formatToRupiah.mjs";

const ItemListServices = ({
  name,
  item_list,
  category,
  view,
  local_storage_services,
  local_storage_services_view,
}) => {
  const { setUseGetPrintingServices } = use(UseGetPrintingServicesContext);
  const { setUseGetScreenPrintingServices } = use(
    UseGetScreenPrintingServicesContext
  );
  const { setServiceDetailModal } = use(ServiceDetailModalContext);
  const { setServiceDetailModalText } = use(ServiceDetailModalTextContext);

  const { setUseGetLocalStorageServicesView } = use(
    UseGetLocalStorageServicesViewContext
  );

  UseLocalStorageServicesView();

  return (
    <>
      <div className="rounded-t-3xl px-5 w-full bg-gray-200 flex flex-wrap place-items-end gap-x-5 gap-y-2">
        <h4 className="text-2xl font-bold">{name}</h4>

        <button
          className="text-red-900 font-bold text-left cursor-pointer"
          type="button"
          onClick={() => {
            view === "few" &&
              localStorage.setItem(
                local_storage_services_view,
                JSON.stringify("all")
              );

            view === "all" &&
              localStorage.setItem(
                local_storage_services_view,
                JSON.stringify("few")
              );

            setUseGetLocalStorageServicesView(true);

            setUseGetPrintingServices(true);
            setUseGetScreenPrintingServices(true);
          }}
        >
          {view === "few" && "Lihat semua"}
          {view === "all" && "Lihat sebagian"}
        </button>
      </div>

      {view === "few" && (
        <div className="w-full overflow-x-auto">
          <div className="py-5 w-max grid grid-flow-col gap-5">
            {item_list.map((data, index) => (
              <div className="relative w-55" key={index}>
                <img
                  className={
                    !data.availability ? "absolute z-1 bg-white/60" : "hidden"
                  }
                  src="/images/stok-barang-tidak-tersedia.png"
                  alt="Stok Barang Tidak Tersedia"
                />

                <img
                  className={
                    !data.availability
                      ? "border-4 border-red-900 rounded-lg rounded-b-none aspect-square object-cover object-center cursor-pointer h-55 grayscale"
                      : "border-4 border-red-900 rounded-lg rounded-b-none aspect-square object-cover object-center cursor-pointer h-55 grayscale-0"
                  }
                  src={`${data.images[0].url || "/images/logo.jpg"}`}
                  alt={data.name}
                  onClick={() => {
                    setServiceDetailModalText({
                      uuid: data.uuid,
                      name: data.name,
                      images: data.images,
                      description: data.description,
                      price: data.price,
                      availability: data.availability,
                      created_at: data.created_at,
                      updated_at: data.updated_at,
                    });

                    setServiceDetailModal(true);
                  }}
                />

                <div className="rounded-b-lg p-2 bg-gray-200">
                  <div className="mb-6 flex flex-wrap place-content-between place-items-center gap-x-3 gap-y-1">
                    <label
                      className="cursor-pointer select-none text-sm xs:text-base md:text-lg hover:font-medium"
                      htmlFor={`${data.name}-${index}`}
                    >
                      {data.name}
                    </label>

                    {data.availability && (
                      <input
                        className="w-4 h-4 accent-red-600 cursor-pointer"
                        id={`${data.name}-${index}`}
                        value={`${data.name}|${category}`}
                        type="checkbox"
                        checked={data.checked}
                        onChange={() => {
                          const localStorageServices = JSON.parse(
                            localStorage.getItem(local_storage_services) || "[]"
                          );

                          if (!localStorageServices[index].checked) {
                            localStorageServices[index].checked =
                              !localStorageServices[index].checked;

                            localStorageServices[index].quantity_to_buy++;
                          } else if (localStorageServices[index].checked) {
                            localStorageServices[index].checked =
                              !localStorageServices[index].checked;

                            localStorageServices[index].quantity_to_buy = 0;
                          }

                          localStorage.setItem(
                            local_storage_services,
                            JSON.stringify(localStorageServices)
                          );

                          setUseGetPrintingServices(true);
                          setUseGetScreenPrintingServices(true);
                        }}
                      />
                    )}
                  </div>

                  <div className="flex flex-wrap gap-x-3 gap-y-0">
                    <span>Harga:</span>
                    <span className="break-all font-medium">
                      {formatToRupiah({ amount: data.price })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === "all" && (
        <ul className="py-5 grid grid-cols-2 xs:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
          <>
            {item_list.map((data, index) => (
              <div className="relative" key={index}>
                <img
                  className={
                    !data.availability ? "absolute z-1 bg-white/60" : "hidden"
                  }
                  src="/images/stok-barang-tidak-tersedia.png"
                  alt="Stok Barang Tidak Tersedia"
                />

                <img
                  className={
                    !data.availability
                      ? "border-4 border-red-900 rounded-lg rounded-b-none aspect-square object-cover object-center cursor-pointer grayscale"
                      : "border-4 border-red-900 rounded-lg rounded-b-none aspect-square object-cover object-center cursor-pointer grayscale-0"
                  }
                  src={`${data.images[0].url || "/images/logo.jpg"}`}
                  alt={data.name}
                  onClick={() => {
                    setServiceDetailModalText({
                      uuid: data.uuid,
                      name: data.name,
                      images: data.images,
                      description: data.description,
                      price: data.price,
                      availability: data.availability,
                      created_at: data.created_at,
                      updated_at: data.updated_at,
                    });

                    setServiceDetailModal(true);
                  }}
                />

                <div className="rounded-b-lg p-2 bg-gray-200">
                  <div className="mb-6 flex flex-wrap place-content-between place-items-center gap-x-3 gap-y-1">
                    <label
                      className="cursor-pointer select-none text-sm xs:text-base md:text-lg hover:font-medium"
                      htmlFor={`${data.name}-${index}`}
                    >
                      {data.name}
                    </label>

                    {data.availability && (
                      <input
                        className="w-4 h-4 accent-red-600 cursor-pointer"
                        id={`${data.name}-${index}`}
                        value={`${data.name}|${category}`}
                        type="checkbox"
                        checked={data.checked}
                        onChange={() => {
                          const localStorageServices = JSON.parse(
                            localStorage.getItem(local_storage_services) || "[]"
                          );

                          if (!localStorageServices[index].checked) {
                            localStorageServices[index].checked =
                              !localStorageServices[index].checked;

                            localStorageServices[index].quantity_to_buy++;
                          } else if (localStorageServices[index].checked) {
                            localStorageServices[index].checked =
                              !localStorageServices[index].checked;

                            localStorageServices[index].quantity_to_buy = 0;
                          }

                          localStorage.setItem(
                            local_storage_services,
                            JSON.stringify(localStorageServices)
                          );

                          setUseGetPrintingServices(true);
                          setUseGetScreenPrintingServices(true);
                        }}
                      />
                    )}
                  </div>

                  <div className="flex flex-wrap gap-x-3 gap-y-0">
                    <span>Harga:</span>
                    <span className="break-all font-medium">
                      {formatToRupiah({ amount: data.price })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </>
        </ul>
      )}

      <ServiceDetailModal />
    </>
  );
};

export default ItemListServices;
