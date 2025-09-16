"use client";

import { use } from "react";

import {
  DeletePrintingServiceModalContext,
  UseDeletePrintingServiceContext,
} from "@/contexts/admin/printing-services/Context";

const DeletePrintingServiceModal = () => {
  const { deletePrintingServiceModal, setDeletePrintingServiceModal } = use(
    DeletePrintingServiceModalContext
  );
  const { setUseDeletePrintingService } = use(UseDeletePrintingServiceContext);

  return (
    <div
      className={`${
        !deletePrintingServiceModal
          ? "hidden"
          : "fixed inset-0 z-2 max-h-screen py-17 flex flex-wrap place-content-center place-items-center bg-white/50"
      }`}
    >
      <form
        className="space-y-16 rounded-lg w-full max-w-180 max-h-full overflow-y-auto bg-gray-200 p-5 sm:p-10"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <h2 className="text-2xl text-center font-medium">
          Hapus Data Jasa Cetak
        </h2>

        <div className="space-y-10">
          <p className="text-lg font-bold text-center">
            Apakah anda yakin ingin menghapus Data Jasa Cetak ini?
          </p>
        </div>

        <div className="flex flex-wrap place-content-between gap-8">
          <button
            className="px-6 py-1 rounded cursor-pointer bg-red-500 text-white hover:bg-red-700 active:bg-red-900 focus:outline-2 focus:outline-red-900"
            type="button"
            onClick={() => setUseDeletePrintingService(true)}
          >
            Hapus Data
          </button>

          <button
            className="px-6 py-1 rounded cursor-pointer bg-gray-500 text-white hover:bg-gray-700 active:bg-gray-900 focus:outline-2 focus:outline-gray-900"
            type="button"
            onClick={() => setDeletePrintingServiceModal(false)}
          >
            Keluar
          </button>
        </div>
      </form>
    </div>
  );
};

export default DeletePrintingServiceModal;
