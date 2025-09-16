"use client";

import { use } from "react";

import {
  DeleteTransactionModalContext,
  UseDeleteTransactionContext,
} from "@/contexts/admin/transactions/Context";

const DeleteTransactionModal = () => {
  const { deleteTransactionModal, setDeleteTransactionModal } = use(
    DeleteTransactionModalContext
  );
  const { setUseDeleteTransaction } = use(UseDeleteTransactionContext);

  return (
    <div
      className={`${
        !deleteTransactionModal
          ? "hidden"
          : "fixed inset-0 z-100 flex flex-wrap place-content-center place-items-center bg-white/50"
      }`}
    >
      <form
        className="space-y-16 p-5 sm:p-10 w-full max-w-150 bg-gray-200"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <h2 className="text-2xl text-center font-medium">
          Hapus Data Transaksi
        </h2>

        <p className="mx-auto w-fit rounded p-2 text-center text-lg bg-gray-300">
          Apakah anda yakin ingin menghapus Data ini?
        </p>

        <div className="flex flex-wrap place-content-between gap-8">
          <button
            className="px-6 py-1 rounded cursor-pointer bg-red-500 text-white hover:bg-red-700 active:bg-red-900 focus:outline-2 focus:outline-red-900"
            type="button"
            onClick={() => setUseDeleteTransaction(true)}
          >
            Hapus Data
          </button>

          <button
            className="px-6 py-1 rounded cursor-pointer bg-gray-500 text-white hover:bg-gray-700 active:bg-gray-900 focus:outline-2 focus:outline-gray-900"
            type="button"
            onClick={() => setDeleteTransactionModal(false)}
          >
            Keluar
          </button>
        </div>
      </form>
    </div>
  );
};

export default DeleteTransactionModal;
