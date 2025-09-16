"use client";

import { use } from "react";

import {
  DeleteScreenPrintingServiceModalContext,
  UseDeleteScreenPrintingServiceContext,
} from "@/contexts/admin/screen-printing-services/Context";

const DeleteScreenPrintingServiceModal = () => {
  const {
    deleteScreenPrintingServiceModal,
    setDeleteScreenPrintingServiceModal,
  } = use(DeleteScreenPrintingServiceModalContext);
  const { setUseDeleteScreenPrintingService } = use(
    UseDeleteScreenPrintingServiceContext
  );

  return (
    <div
      className={`${
        !deleteScreenPrintingServiceModal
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
          Hapus Data Jasa Sablon
        </h2>

        <div className="space-y-10">
          <p className="text-lg font-bold text-center">
            Apakah anda yakin ingin menghapus Data Jasa Sablon ini?
          </p>
        </div>

        <div className="flex flex-wrap place-content-between gap-8">
          <button
            className="px-6 py-1 rounded cursor-pointer bg-red-500 text-white hover:bg-red-700 active:bg-red-900 focus:outline-2 focus:outline-red-900"
            type="button"
            onClick={() => setUseDeleteScreenPrintingService(true)}
          >
            Hapus Data
          </button>

          <button
            className="px-6 py-1 rounded cursor-pointer bg-gray-500 text-white hover:bg-gray-700 active:bg-gray-900 focus:outline-2 focus:outline-gray-900"
            type="button"
            onClick={() => setDeleteScreenPrintingServiceModal(false)}
          >
            Keluar
          </button>
        </div>
      </form>
    </div>
  );
};

export default DeleteScreenPrintingServiceModal;
