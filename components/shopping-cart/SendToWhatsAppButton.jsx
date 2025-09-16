"use client";

import Link from "next/link";

import { use } from "react";

import { PrintingServicesContext } from "@/contexts/home/printing-services/Context";
import { ScreenPrintingServicesContext } from "@/contexts/home/screen-printing-services/Context";
import { PaymentModalTextContext } from "@/contexts/shopping-cart/Context";

import WhatsApp from "@/components/svg/WhatsApp";

import formatToRupiah from "@/utils/currency/formatToRupiah.mjs";

const SendToWhatsAppButton = () => {
  const { printingServices } = use(PrintingServicesContext);
  const { screenPrintingServices } = use(ScreenPrintingServicesContext);
  const { paymentModalText } = use(PaymentModalTextContext);

  const items = [
    ...printingServices.filter(
      (item) => item.checked && item.quantity_to_buy > 0
    ),
    ...screenPrintingServices.filter(
      (item) => item.checked && item.quantity_to_buy > 0
    )
  ].sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));

  const headerText =
    "Rekap Order Customer SAD Sablon %26 Printing%0A----------------------------------------------%0APelanggan Yth, terima kasih atas pesanan Anda.%0ABerikut adalah detail pesanan Anda:";

  const printingServicesText =
    "*Jasa Cetak*:%0A-" +
    items
      .filter(
        (item) =>
          item.service_type === "printing_services" &&
          item.checked &&
          item.quantity_to_buy > 0
      )
      .map(
        (item) =>
          `%0A${item.name}%0A${formatToRupiah({ amount: item.price })} x ${
            item.quantity_to_buy
          } pcs = ${formatToRupiah({
            amount: item.price * item.quantity_to_buy
          })}`
      )
      .join("%0A") +
    "%0A-";

  const screenPrintingServicesText =
    "*Jasa Sablon*:%0A-" +
    items
      .filter(
        (item) =>
          item.service_type === "screen_printing_services" &&
          item.checked &&
          item.quantity_to_buy > 0
      )
      .map(
        (item) =>
          `%0A${item.name}%0A${formatToRupiah({ amount: item.price })} x ${
            item.quantity_to_buy
          } pcs = ${formatToRupiah({
            amount: item.price * item.quantity_to_buy
          })}`
      )
      .join("%0A") +
    "%0A-";

  const totalPayment = items.reduce(
    (accumulator, currentValue) =>
      accumulator + currentValue.price * currentValue.quantity_to_buy,
    0
  );

  const footerText = `*Total Pembayaran : ${formatToRupiah({
    amount: totalPayment
  })}*%0A%0A*Pesanan Diproses setelah melakukan minimal Transfer 50% dari total harga ya Kak*%0A%0ATransfer Pembayaran ke:%0A%0A*${
    paymentModalText.account_payment
  }*%0A${paymentModalText.value}%0A%0Aa.n. ${
    paymentModalText.full_name
  }%0A(kirim foto/screenshot bukti pembayaran Anda)%0A%0ATerima Kasih`;

  return (
    <Link
      className="rounded-md px-6 py-2 flex flex-wrap place-items-center gap-4 font-medium cursor-pointer text-white bg-green-500 hover:bg-green-600 active:bg-green-700 focus:outline-2 focus:outline-green-700"
      href={`https://api.whatsapp.com/send/?phone=${process.env.NEXT_PUBLIC_WHATSAPP_PHONE_NUMBER}&text=${headerText}%0A%0A${printingServicesText}%0A%0A${screenPrintingServicesText}%0A%0A${footerText}&type=phone_number`}
      onClick={() => {
        localStorage.removeItem("printing_services");

        localStorage.removeItem("screen_printing_services");
      }}
    >
      <span>Kirim ke WhatsApp</span>

      <WhatsApp size={28} />
    </Link>
  );
};

export default SendToWhatsAppButton;
