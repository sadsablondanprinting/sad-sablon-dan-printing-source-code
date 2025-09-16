"use client";

import { use } from "react";

import {
  TransactionsContext,
  PostTransactionModalContext,
  // PutTransactionModalTextContext,
  // PutTransactionModalContext,
  DeleteTransactionModalTextContext,
  DeleteTransactionModalContext,
} from "@/contexts/admin/transactions/Context";

import UseGetTransactions from "@/hooks/admin/transactions/UseGetTransactions";
import UsePostTransaction from "@/hooks/admin/transactions/UsePostTransaction";
// import UsePutTransaction from "@/hooks/admin/transactions/UsePutTransaction";
import UseDeleteTransaction from "@/hooks/admin/transactions/UseDeleteTransaction";

import PostTransactionModal from "@/components/admin-dashboard/transactions/PostTransactionModal";
// import PutTransactionModal from "@/components/admin-dashboard/transactions/PutTransactionModal";
import DeleteTransactionModal from "@/components/admin-dashboard/transactions/DeleteTransactionModal";

import formattedAsiaJakartaTime from "@/utils/time/formattedAsiaJakartaTime.mjs";

const Transactions = () => {
  const { transactions } = use(TransactionsContext);

  const { setPostTransactionModal } = use(PostTransactionModalContext);

  // const { setPutTransactionModalText } = use(PutTransactionModalTextContext);
  // const { setPutTransactionModal } = use(PutTransactionModalContext);

  const { setDeleteTransactionModalText } = use(
    DeleteTransactionModalTextContext
  );
  const { setDeleteTransactionModal } = use(DeleteTransactionModalContext);

  transactions.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  UseGetTransactions();
  UsePostTransaction();
  // UsePutTransaction();
  UseDeleteTransaction();

  return (
    <>
      <div className="grid gap-15">
        <div className="flex flex-wrap gap-15 place-content-between place-items-center">
          <h1 className="text-3xl font-medium">Transaksi</h1>

          <button
            className="px-6 py-1 rounded cursor-pointer bg-blue-500 text-white hover:bg-blue-700 active:bg-blue-900 focus:outline-2 focus:outline-blue-900"
            type="button"
            onClick={() => setPostTransactionModal(true)}
          >
            Tambah Data
          </button>
        </div>

        <div className="hidden lg:block">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            <p className="border-2 p-2 font-medium">Nama Barang</p>

            <p className="border-2 p-2 font-medium border-l-0">Jumlah Barang</p>

            <p className="border-2 p-2 font-medium border-l-0">
              Ditambahkan Tanggal
            </p>

            <p className="border-2 p-2 font-medium border-l-0">
              Diperbarui Tanggal
            </p>

            <p className="border-2 p-2 font-medium border-l-0 text-center">
              Aksi
            </p>
          </div>

          {transactions.length > 0 &&
            transactions.map((data, index) => (
              <div key={index} className="grid grid-cols-1 lg:grid-cols-5">
                <p className="border-2 p-2 border-t-0">{data.name}</p>

                <p className="border-2 p-2 border-l-0 border-t-0">
                  {data.quantity}
                </p>

                <p className="border-2 p-2 border-l-0 border-t-0">
                  {formattedAsiaJakartaTime({ param: data.created_at })}
                </p>

                <p className="border-2 p-2 border-l-0 border-t-0">
                  {formattedAsiaJakartaTime({ param: data.updated_at })}
                </p>

                <div className="border-2 p-2 border-l-0 border-t-0 flex flex-wrap gap-3 place-content-center">
                  {/* <button
                    className="px-6 py-1 rounded cursor-pointer bg-amber-300 hover:bg-amber-500 hover:text-white active:bg-amber-700 active:text-white focus:outline-2 focus:outline-amber-700"
                    type="button"
                    onClick={() => {
                      setPutTransactionModalText({
                        uuid: data.uuid,
                        name: data.name,
                        quantity: data.quantity,
                        created_at: data.created_at,
                        updated_at: data.updated_at,
                      });

                      setPutTransactionModal(true);
                    }}
                  >
                    Edit Data
                  </button> */}

                  <button
                    className="px-6 py-1 rounded cursor-pointer bg-red-500 text-white hover:bg-red-700 active:bg-red-900 focus:outline-2 focus:outline-red-900"
                    type="button"
                    onClick={() => {
                      setDeleteTransactionModalText({
                        uuid: data.uuid,
                        name: data.name,
                        quantity: data.quantity,
                        created_at: data.created_at,
                        updated_at: data.updated_at,
                      });

                      setDeleteTransactionModal(true);
                    }}
                  >
                    Hapus Data
                  </button>
                </div>
              </div>
            ))}
        </div>

        <div className="grid gap-10 lg:hidden">
          {transactions.length > 0 &&
            transactions.map((data, index) => (
              <div key={index} className="grid grid-cols-2 lg:grid-cols-5">
                <p className="border-2 p-2 font-medium">Nama Barang</p>
                <p className="border-2 p-2 border-l-0">{data.name}</p>

                <p className="border-2 p-2 font-medium border-t-0">
                  Jumlah Barang
                </p>
                <p className="border-2 p-2 border-l-0 border-t-0">
                  {data.quantity}
                </p>

                <p className="border-2 p-2 font-medium border-t-0">
                  Ditambahkan Tanggal
                </p>
                <p className="border-2 p-2 border-l-0 border-t-0">
                  {formattedAsiaJakartaTime({ param: data.created_at })}
                </p>

                <p className="border-2 p-2 font-medium border-t-0">
                  Diperbarui Tanggal
                </p>
                <p className="border-2 p-2 border-l-0 border-t-0">
                  {formattedAsiaJakartaTime({ param: data.updated_at })}
                </p>

                <div className="col-span-2 border-2 p-2 border-t-0 flex flex-wrap gap-3 place-content-center">
                  {/* <button
                    className="px-6 py-1 rounded cursor-pointer bg-amber-300 hover:bg-amber-500 hover:text-white active:bg-amber-700 active:text-white focus:outline-2 focus:outline-amber-700"
                    type="button"
                    onClick={() => {
                      setPutTransactionModalText({
                        uuid: data.uuid,
                        name: data.name,
                        quantity: data.quantity,
                        created_at: data.created_at,
                        updated_at: data.updated_at,
                      });

                      setPutTransactionModal(true);
                    }}
                  >
                    Edit Data
                  </button> */}

                  <button
                    className="px-6 py-1 rounded cursor-pointer bg-red-500 text-white hover:bg-red-700 active:bg-red-900 focus:outline-2 focus:outline-red-900"
                    type="button"
                    onClick={() => {
                      setDeleteTransactionModalText({
                        uuid: data.uuid,
                        name: data.name,
                        quantity: data.quantity,
                        created_at: data.created_at,
                        updated_at: data.updated_at,
                      });

                      setDeleteTransactionModal(true);
                    }}
                  >
                    Hapus Data
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>

      <PostTransactionModal />
      {/* <PutTransactionModal /> */}
      <DeleteTransactionModal />
    </>
  );
};

export default Transactions;
