"use client";

import { use } from "react";

import { PrintingServicesContext } from "@/contexts/home/printing-services/Context";
import { ScreenPrintingServicesContext } from "@/contexts/home/screen-printing-services/Context";

import UseGetPrintingServices from "@/hooks/home/printing-services/UseGetPrintingServices";
import UseGetScreenPrintingServices from "@/hooks/home/screen-printing-services/UseGetScreenPrintingServices";
import UsePaymentModal from "@/hooks/shopping-cart/UsePaymentModal";

import MinusButton from "@/components/shopping-cart/MinusButton";
import TextInput from "@/components/shopping-cart/TextInput";
import PlusButton from "@/components/shopping-cart/PlusButton";
import SelectPaymentMethodButton from "@/components/shopping-cart/SelectPaymentMethodButton";
import CheckoutButton from "@/components/shopping-cart/CheckoutButton";
import PaymentModal from "@/components/shopping-cart/PaymentModal";

import formatToRupiah from "@/utils/currency/formatToRupiah.mjs";

const ShoppingCart = () => {
  const { printingServices } = use(PrintingServicesContext);
  const { screenPrintingServices } = use(ScreenPrintingServicesContext);

  UseGetPrintingServices();
  UseGetScreenPrintingServices();
  UsePaymentModal();

  const items = [
    ...printingServices.filter(
      (item) => item.checked && item.quantity_to_buy > 0
    ),
    ...screenPrintingServices.filter(
      (item) => item.checked && item.quantity_to_buy > 0
    )
  ].sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));

  return (
    <>
      <section className="m-10">
        <div className="container mx-auto space-y-10 rounded-lg p-5 max-w-350 bg-gray-100">
          {items.length === 0 ? (
            <h1 className="text-xl font-medium text-center">
              Tidak ada Jasa Cetak atau Jasa Sablon pada Keranjang
            </h1>
          ) : (
            <>
              {items.map((item, index) => (
                <div
                  className="rounded-lg bg-gray-200 grid sm:grid-cols-12 gap-5"
                  key={index}
                >
                  <div className="rounded-l-lg bg-gray-300 sm:col-span-5 md:col-span-4 lg:col-span-3 xl:col-span-2">
                    <img
                      className="rounded-tl-lg aspect-square object-cover object-center"
                      src={item.images[0].url}
                      alt={item.name}
                    />
                  </div>

                  <div className="space-y-10 p-4 grid sm:col-span-7 md:col-span-8 lg:col-span-9 xl:col-span-10 break-all">
                    <h1 className="flex flex-wrap gap-x-3 gap-y-0 font-medium">
                      {item.name}

                      <span>({item.quantity_to_buy} pcs)</span>
                    </h1>

                    <p
                      dangerouslySetInnerHTML={{
                        __html: item.description.replace(/\n/g, "<br />")
                      }}
                    />

                    <div className="flex flex-wrap place-content-between place-items-center gap-6">
                      <p className="flex flex-wrap gap-x-3 gap-y-0">
                        Harga:
                        <span className="font-medium">
                          {formatToRupiah({ amount: item.price })}
                        </span>
                      </p>

                      <div className="rounded-full bg-gray-100 flex flex-wrap gap-3 place-items-center">
                        <MinusButton item={item} />

                        <TextInput item={item} />

                        <PlusButton item={item} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex flex-wrap place-content-between gap-10 text-xl">
                <div className="flex flex-wrap place-items-end gap-x-15 gap-y-5">
                  <p className="flex flex-wrap gap-x-3 gap-y-0">
                    Total Harga:
                    <span className="font-medium">
                      {formatToRupiah({
                        amount: items.reduce(
                          (accumulator, currentValue) =>
                            accumulator +
                            currentValue.price * currentValue.quantity_to_buy,
                          0
                        )
                      })}
                    </span>
                  </p>

                  <SelectPaymentMethodButton />
                </div>

                <CheckoutButton />
              </div>
            </>
          )}
        </div>
      </section>

      <PaymentModal />
    </>
  );
};

export default ShoppingCart;
