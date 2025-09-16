"use client";

import { use } from "react";

import {
  PutItemModalContext,
  PutItemModalTextContext,
  UsePutItemContext,
} from "@/contexts/admin/items/Context";

import TextInput from "@/components/admin-dashboard/TextInput";

const PutItemModal = () => {
  const { putItemModal, setPutItemModal } = use(PutItemModalContext);
  const { putItemModalText, setPutItemModalText } = use(
    PutItemModalTextContext
  );
  const { setUsePutItem } = use(UsePutItemContext);

  const handleInput = (e) => {
    setPutItemModalText((previousData) => ({
      ...previousData,
      [e.target.id]: e.target.value,
    }));
  };

  return (
    <div
      className={`${
        !putItemModal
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
        <h2 className="text-2xl text-center font-medium">Ubah Data Barang</h2>

        <div className="space-y-8">
          <TextInput
            id="name"
            name="Nama Barang"
            type="text"
            value={putItemModalText.name}
            onHandleChange={handleInput}
          />

          <TextInput
            id="quantity"
            name="Jumlah Barang"
            type="text"
            value={putItemModalText.quantity}
            onHandleChange={handleInput}
          />
        </div>

        <div className="flex flex-wrap place-content-between gap-8">
          <button
            className="px-6 py-1 rounded cursor-pointer bg-amber-300 hover:bg-amber-500 hover:text-white active:bg-amber-700 active:text-white focus:outline-2 focus:outline-amber-700"
            type="button"
            onClick={() => setUsePutItem(true)}
          >
            Perbarui Data
          </button>

          <button
            className="px-6 py-1 rounded cursor-pointer bg-gray-500 text-white hover:bg-gray-700 active:bg-gray-900 focus:outline-2 focus:outline-gray-900"
            type="button"
            onClick={() => setPutItemModal(false)}
          >
            Keluar
          </button>
        </div>
      </form>
    </div>
  );
};

export default PutItemModal;
