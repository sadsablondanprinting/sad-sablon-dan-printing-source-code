"use client";

import { use } from "react";

import {
  ScreenPrintingServicesContext,
  PostScreenPrintingServiceModalContext,
  PutScreenPrintingServiceModalTextContext,
  PutScreenPrintingServiceModalContext,
  DeleteScreenPrintingServiceModalTextContext,
  DeleteScreenPrintingServiceModalContext,
} from "@/contexts/admin/screen-printing-services/Context";

import UseGetScreenPrintingServices from "@/hooks/admin/screen-printing-services/UseGetScreenPrintingServices";
import UsePostScreenPrintingService from "@/hooks/admin/screen-printing-services/UsePostScreenPrintingService";
import UsePutScreenPrintingService from "@/hooks/admin/screen-printing-services/UsePutScreenPrintingService";
import UseDeleteScreenPrintingService from "@/hooks/admin/screen-printing-services/UseDeleteScreenPrintingService";

import PostScreenPrintingServiceModal from "@/components/admin-dashboard/screen-printing-services/PostScreenPrintingServiceModal";
import PutScreenPrintingServiceModal from "@/components/admin-dashboard/screen-printing-services/PutScreenPrintingServiceModal";
import DeleteScreenPrintingServiceModal from "@/components/admin-dashboard/screen-printing-services/DeleteScreenPrintingServiceModal";

import formatToRupiah from "@/utils/currency/formatToRupiah.mjs";
import formattedAsiaJakartaTime from "@/utils/time/formattedAsiaJakartaTime.mjs";

const ScreenPrintingServices = () => {
  const { screenPrintingServices } = use(ScreenPrintingServicesContext);

  const { setPostScreenPrintingServiceModal } = use(
    PostScreenPrintingServiceModalContext
  );

  const { setPutScreenPrintingServiceModalText } = use(
    PutScreenPrintingServiceModalTextContext
  );
  const { setPutScreenPrintingServiceModal } = use(
    PutScreenPrintingServiceModalContext
  );

  const { setDeleteScreenPrintingServiceModalText } = use(
    DeleteScreenPrintingServiceModalTextContext
  );
  const { setDeleteScreenPrintingServiceModal } = use(
    DeleteScreenPrintingServiceModalContext
  );

  screenPrintingServices.sort(
    (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
  );

  UseGetScreenPrintingServices();
  UsePostScreenPrintingService();
  UsePutScreenPrintingService();
  UseDeleteScreenPrintingService();

  return (
    <>
      <div className="grid gap-15">
        <div className="flex flex-wrap gap-15 place-content-between place-items-center">
          <h1 className="text-3xl font-medium">Jasa Sablon</h1>

          <button
            className="px-6 py-1 rounded cursor-pointer bg-blue-500 text-white hover:bg-blue-700 active:bg-blue-900 focus:outline-2 focus:outline-blue-900"
            type="button"
            onClick={() => setPostScreenPrintingServiceModal(true)}
          >
            Tambah Data
          </button>
        </div>

        <div className="w-full overflow-x-auto">
          <div className="w-max grid grid-flow-col">
            <p className="w-60 border-4 border-white p-2 bg-gray-200 font-medium">
              Nama
            </p>

            <p className="w-60 border-4 border-white p-2 bg-gray-200 font-medium border-l-0">
              Gambar
            </p>

            <p className="w-60 border-4 border-white p-2 bg-gray-200 font-medium border-l-0">
              Deskripsi
            </p>

            <p className="w-60 border-4 border-white p-2 bg-gray-200 font-medium border-l-0">
              Harga
            </p>

            <p className="w-60 border-4 border-white p-2 bg-gray-200 font-medium border-l-0">
              Ketersediaan
            </p>

            {/* <p className="w-60 border-4 border-white p-2 bg-gray-200 font-medium border-l-0">
              Ditambahkan Tanggal
            </p> */}

            <p className="w-60 border-4 border-white p-2 bg-gray-200 font-medium border-l-0">
              Diperbarui Tanggal
            </p>

            <p className="w-60 border-4 border-white p-2 bg-gray-200 font-medium border-l-0 text-center">
              Aksi
            </p>
          </div>

          {screenPrintingServices.length > 0 &&
            screenPrintingServices.map((data, index) => (
              <div className="w-max grid grid-flow-col" key={index}>
                <p className="w-60 h-60 border-4 border-white p-2 bg-gray-200 border-t-0">
                  {data.name}
                </p>

                <div className="w-60 h-60 border-4 border-white border-l-0 border-t-0">
                  <img
                    className={
                      !data.availability
                        ? "w-full h-full aspect-square object-cover object-center grayscale"
                        : "w-full h-full aspect-square object-cover object-center grayscale-0"
                    }
                    src={data.images[0].url || null}
                    alt={data.images[0].title}
                  />
                </div>

                <p
                  className="w-60 h-60 overflow-scroll border-4 border-white p-2 bg-gray-200 border-l-0 border-t-0"
                  dangerouslySetInnerHTML={{
                    __html: data.description.replace(/\n/g, "<br />"),
                  }}
                ></p>

                <p className="w-60 h-60 border-4 border-white p-2 bg-gray-200 border-l-0 border-t-0">
                  {formatToRupiah({ amount: data.price })}
                </p>

                <p className="w-60 h-60 border-4 border-white p-2 bg-gray-200 border-l-0 border-t-0">
                  {!data.availability ? "Tidak Tersedia" : "Tersedia"}
                </p>

                {/* <p className="w-60 h-60 border-4 border-white p-2 bg-gray-200 border-l-0 border-t-0">
                  {formattedAsiaJakartaTime({ param: data.created_at })}
                </p> */}

                <p className="w-60 h-60 border-4 border-white p-2 bg-gray-200 border-l-0 border-t-0">
                  {formattedAsiaJakartaTime({ param: data.updated_at })}
                </p>

                <div className="w-60 h-60 border-4 border-white p-2 bg-gray-200 border-l-0 border-t-0 grid grid-flow-row place-content-center gap-3">
                  <button
                    className="px-6 py-1 rounded cursor-pointer bg-amber-500 text-white hover:bg-amber-700 active:bg-amber-900 focus:outline-2 focus:outline-amber-900"
                    type="button"
                    onClick={() => {
                      setPutScreenPrintingServiceModalText({
                        uuid: data.uuid,
                        name: data.name,
                        images: data.images,
                        description: data.description,
                        price: data.price,
                        availability: data.availability,
                        created_at: data.created_at,
                        updated_at: data.updated_at,
                      });

                      setPutScreenPrintingServiceModal(true);
                    }}
                  >
                    Edit Data
                  </button>

                  <button
                    className="px-6 py-1 rounded cursor-pointer bg-red-500 text-white hover:bg-red-700 active:bg-red-900 focus:outline-2 focus:outline-red-900"
                    type="button"
                    onClick={() => {
                      setDeleteScreenPrintingServiceModalText({
                        uuid: data.uuid,
                        images: data.images,
                      });

                      setDeleteScreenPrintingServiceModal(true);
                    }}
                  >
                    Hapus Data
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>

      <PostScreenPrintingServiceModal />
      <PutScreenPrintingServiceModal />
      <DeleteScreenPrintingServiceModal />
    </>
  );
};

export default ScreenPrintingServices;
