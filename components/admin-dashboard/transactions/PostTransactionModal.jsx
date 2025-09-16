"use client";

import { use } from "react";

import {
  PostTransactionModalContext,
  PostTransactionModalTextContext,
  UsePostTransactionContext,
} from "@/contexts/admin/transactions/Context";

import TextInput from "@/components/admin-dashboard/TextInput";

const PostTransactionModal = () => {
  const { postTransactionModal, setPostTransactionModal } = use(
    PostTransactionModalContext
  );
  const { postTransactionModalText, setPostTransactionModalText } = use(
    PostTransactionModalTextContext
  );
  const { setUsePostTransaction } = use(UsePostTransactionContext);

  const handleInput = (e) => {
    setPostTransactionModalText((previousData) => ({
      ...previousData,
      [e.target.id]: e.target.value,
    }));
  };

  return (
    <div
      className={`${
        !postTransactionModal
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
          Tambah Data Transaksi
        </h2>

        <div className="space-y-8">
          <TextInput
            id="name"
            name="Nama Barang"
            type="text"
            value={postTransactionModalText.name}
            onHandleChange={handleInput}
          />

          <TextInput
            id="quantity"
            name="Jumlah Barang"
            type="text"
            value={postTransactionModalText.quantity}
            onHandleChange={handleInput}
          />
        </div>

        <div className="flex flex-wrap place-content-between gap-8">
          <button
            className="px-6 py-1 rounded cursor-pointer bg-blue-500 text-white hover:bg-blue-700 active:bg-blue-900 focus:outline-2 focus:outline-blue-900"
            type="button"
            onClick={() => setUsePostTransaction(true)}
          >
            Tambah Data
          </button>

          <button
            className="px-6 py-1 rounded cursor-pointer bg-gray-500 text-white hover:bg-gray-700 active:bg-gray-900 focus:outline-2 focus:outline-gray-900"
            type="button"
            onClick={() => setPostTransactionModal(false)}
          >
            Keluar
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostTransactionModal;
