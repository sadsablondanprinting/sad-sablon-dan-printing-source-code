"use client";

import { use } from "react";

import {
  PaymentModalContext,
  PaymentModalTextContext
} from "@/contexts/shopping-cart/Context";

import Clipboard from "@/components/svg/Clipboard";
import SendToWhatsAppButton from "@/components/shopping-cart/SendToWhatsAppButton";

const PaymentModal = () => {
  const { paymentModal, setPaymentModal } = use(PaymentModalContext);
  const { paymentModalText } = use(PaymentModalTextContext);

  return (
    <section
      className={
        !paymentModal
          ? "hidden"
          : "fixed z-3 inset-0 px-5 py-10 place-content-center place-items-center bg-gray-600/30"
      }
    >
      <div className="h-full place-content-center overflow-y-auto">
        <div className="rounded-xl space-y-20 w-full max-w-150 bg-white p-5 sm:p-10">
          <h2 className="text-2xl text-center font-medium">
            Pembayaran dengan{" "}
            <span className="font-bold">
              {paymentModalText.account_payment}
            </span>
          </h2>

          <div className="space-y-10 text-lg">
            <img
              className="w-40 mx-auto"
              src={paymentModalText.image_url}
              alt={paymentModalText.account_payment}
            />

            <div className="rounded space-y-5 p-2 bg-gray-300">
              <div className="flex flex-wrap gap-3">
                <p>
                  Nomor Transfer Tujuan:{" "}
                  <span className="font-medium">{paymentModalText.value}</span>
                </p>

                <button
                  className="cursor-pointer"
                  onClick={() => {
                    navigator.clipboard.writeText(paymentModalText.value);
                  }}
                >
                  <Clipboard className="p-1 bg-white rounded-full" size={26} />
                </button>
              </div>

              <p>
                Atas Nama:{" "}
                <span className="font-medium">
                  {paymentModalText.full_name}
                </span>
              </p>
            </div>

            <p>
              Silakan lakukan pembayaran dengan minimal transfer sebesar 50%
              dari total harga ke nomor rekening yang tertera. Setelah itu,
              kirimkan bukti pembayaran dengan menekan tombol 'Kirim ke
              WhatsApp'.
            </p>
          </div>

          <div className="flex flex-wrap place-content-between gap-8">
            <SendToWhatsAppButton />

            <button
              className="px-6 py-1 rounded cursor-pointer bg-gray-500 text-white hover:bg-gray-700 active:bg-gray-900 focus:outline-2 focus:outline-gray-900"
              type="button"
              onClick={() => setPaymentModal(false)}
            >
              Keluar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentModal;
