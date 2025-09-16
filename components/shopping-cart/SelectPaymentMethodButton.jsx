"use client";

import { Fragment, use } from "react";

import {
  PaymentMethodContext,
  PaymentModalTextContext,
} from "@/contexts/shopping-cart/Context";

import UsePaymentMethod from "@/hooks/shopping-cart/UsePaymentMethod";

const SelectPaymentMethodButton = () => {
  const { paymentMethod } = use(PaymentMethodContext);
  const { setPaymentModalText } = use(PaymentModalTextContext);

  UsePaymentMethod();

  return (
    <select
      className="shadow-md rounded-md p-2 bg-gray-200 font-medium cursor-pointer"
      id="payment-method"
      defaultValue=""
      onChange={(e) => {
        const filtered = paymentMethod.filter(
          (data) => data.account_payment === e.target.value
        )[0];

        setPaymentModalText((previous) => ({
          ...previous,
          account_payment: filtered.account_payment,
          image_url: filtered.image_url,
          full_name: filtered.full_name,
          value: filtered.value,
        }));
      }}
    >
      <option value="" disabled={true}>
        Metode Pembayaran
      </option>
      {paymentMethod.map((data, index) => (
        <Fragment key={index}>
          <option value={data.account_payment}>{data.account_payment}</option>
        </Fragment>
      ))}
    </select>
  );
};

export default SelectPaymentMethodButton;
