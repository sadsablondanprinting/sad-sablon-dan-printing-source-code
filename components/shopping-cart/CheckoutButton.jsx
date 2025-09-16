import { use } from "react";

import {
  PaymentModalContext,
  PaymentModalTextContext,
} from "@/contexts/shopping-cart/Context";

const CheckoutButton = () => {
  const { setPaymentModal } = use(PaymentModalContext);
  const { paymentModalText } = use(PaymentModalTextContext);

  return (
    <button
      className="shadow-md rounded-md px-6 py-2 font-medium cursor-pointer bg-gray-200 hover:bg-gray-400 hover:text-white active:bg-gray-600 active:text-white focus:outline-2 focus:outline-gray-600"
      type="button"
      onClick={() => {
        !paymentModalText ? "" : setPaymentModal(true);
      }}
    >
      Checkout
    </button>
  );
};

export default CheckoutButton;
