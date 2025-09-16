"use client";

import { use } from "react";

import {
  ServiceDetailModalContext,
  ServiceDetailModalTextContext,
  CurrentImageModalContext,
} from "@/contexts/home/service-detail-modal/Context";

import UseServiceDetailModal from "@/hooks/home/service-detail-modal/UseServiceDetailModal";

import X from "@/components/svg/X";
// import CircleArrowLeft from "@/components/svg/CircleArrowLeft";
// import CircleArrowRight from "@/components/svg/CircleArrowRight";
import Circle from "@/components/svg/Circle";

import formatToRupiah from "@/utils/currency/formatToRupiah.mjs";

const ServiceDetailModal = () => {
  const { serviceDetailModal, setServiceDetailModal } = use(
    ServiceDetailModalContext
  );
  const { serviceDetailModalText } = use(ServiceDetailModalTextContext);
  const { currentImageModal, setCurrentImageModal } = use(
    CurrentImageModalContext
  );

  // const previousImage = () => {
  //   setCurrentImageModal((previous) =>
  //     previous === 0 ? serviceDetailModalText.images.length - 1 : previous - 1
  //   );
  // };

  // const nextImage = () => {
  //   setCurrentImageModal((previous) =>
  //     previous === serviceDetailModalText.images.length - 1 ? 0 : previous + 1
  //   );
  // };

  UseServiceDetailModal();

  return (
    <section
      className={
        !serviceDetailModal
          ? "hidden"
          : "fixed z-3 inset-0 px-5 py-10 place-content-center place-items-center bg-gray-600/30"
      }
    >
      <div className="rounded-xl h-full place-content-center overflow-y-auto">
        <div className="relative place-content-center w-full max-w-150 bg-white">
          <div className="absolute right-0 top-0 p-2">
            <button
              className="cursor-pointer"
              type="button"
              onClick={() => setServiceDetailModal(false)}
            >
              <X className="rounded-full p-1 bg-gray-200" size={35} />
            </button>
          </div>

          <div className="grid px-10 place-items-center">
            <div className="mt-10">
              <h1 className="mb-10 text-4xl font-medium">
                {serviceDetailModalText.name}
              </h1>
            </div>

            <div className="flex flex-wrap place-items-center gap-7">
              {/* {serviceDetailModalText.images.length > 1 && (
              <button
                onClick={previousImage}
                className="rounded-full p-2 text-white cursor-pointer bg-black/50 hover:bg-gray-200 group hidden sm:block"
              >
                <CircleArrowLeft size={35} />
              </button>
            )} */}

              <div className="p-5 w-full xs:max-w-100 h-full xs:max-h-100">
                <img
                  className={
                    !serviceDetailModalText.availability
                      ? "border-4 border-red-900 rounded-xl w-full h-full aspect-square object-cover object-center grayscale"
                      : "border-4 border-red-900 rounded-xl w-full h-full aspect-square object-cover object-center grayscale-0"
                  }
                  src={
                    serviceDetailModalText.images[currentImageModal]?.url ||
                    null
                  }
                  alt={
                    serviceDetailModalText.images[currentImageModal]?.title ||
                    ""
                  }
                  title={
                    serviceDetailModalText.images[currentImageModal]?.title ||
                    ""
                  }
                />
              </div>

              {/* {serviceDetailModalText.images.length > 1 && (
              <button
                onClick={nextImage}
                className="rounded-full p-2 text-white cursor-pointer bg-black/50 hover:bg-gray-200 group hidden sm:block"
              >
                <CircleArrowRight size={35} />
              </button>
            )} */}
            </div>

            <div className="mb-10 flex flex-wrap gap-2">
              {serviceDetailModalText.images.map((_, index) => (
                <button
                  key={index}
                  className={`${
                    currentImageModal !== index
                      ? "rounded-full p-2 text-white cursor-pointer bg-gray-200 hover:bg-gray-600 active:bg-gray-800 group"
                      : "rounded-full p-2 text-white cursor-pointer bg-gray-400 hover:bg-gray-600 active:bg-gray-800 group"
                  }`}
                  onClick={() => setCurrentImageModal(index)}
                >
                  <Circle size={2} />
                </button>
              ))}
            </div>

            {/* <div className="flex flex-wrap place-content-between w-full">
            {serviceDetailModalText.images.length > 1 && (
              <div className="px-5 xs:px-0">
                <button
                  onClick={previousImage}
                  className="rounded-full p-2 text-white cursor-pointer bg-black/50 hover:bg-gray-200 group block sm:hidden"
                >
                  <CircleArrowLeft size={30} />
                </button>
              </div>
            )}

            {serviceDetailModalText.images.length > 1 && (
              <div className="px-5 xs:px-0">
                <button
                  onClick={nextImage}
                  className="rounded-full p-2 text-white cursor-pointer bg-black/50 hover:bg-gray-200 group block sm:hidden"
                >
                  <CircleArrowRight size={30} />
                </button>
              </div>
            )}
          </div> */}

            <div className="mb-10 xs:rounded-b-xl py-5 w-full grid gap-8 bg-gray-300">
              <p className="px-5 flex flex-wrap gap-x-4 gap-y-0 text-xl">
                <span>Harga:</span>
                <span className="font-medium">
                  {formatToRupiah({ amount: serviceDetailModalText.price })}
                </span>
              </p>

              <p className="px-5 flex flex-wrap gap-x-4 gap-y-0 text-xl">
                <span>Ketersediaan:</span>
                <span className="font-medium">
                  {!serviceDetailModalText.availability
                    ? "Tidak Tersedia"
                    : "Tersedia"}
                </span>
              </p>

              <p className="px-5 flex flex-col text-xl">
                <span>Deskripsi:</span>
                <span
                  className="font-medium"
                  dangerouslySetInnerHTML={{
                    __html: serviceDetailModalText.description.replace(
                      /\n/g,
                      "<br />"
                    ),
                  }}
                ></span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetailModal;
