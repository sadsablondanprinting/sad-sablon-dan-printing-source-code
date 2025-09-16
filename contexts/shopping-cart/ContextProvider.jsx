"use client";

import { useState } from "react";

import {
  PaymentMethodContext,
  UsePaymentMethodContext,
  PaymentModalContext,
  PaymentModalTextContext,
} from "@/contexts/shopping-cart/Context";

const ContextProvider = ({ children }) => {
  const [paymentMethod, setPaymentMethod] = useState([]);
  const [usePaymentMethod, setUsePaymentMethod] = useState(false);
  const [paymentModal, setPaymentModal] = useState("");
  const [paymentModalText, setPaymentModalText] = useState("");

  return (
    <PaymentMethodContext value={{ paymentMethod, setPaymentMethod }}>
      <UsePaymentMethodContext
        value={{ usePaymentMethod, setUsePaymentMethod }}
      >
        <PaymentModalContext value={{ paymentModal, setPaymentModal }}>
          <PaymentModalTextContext
            value={{ paymentModalText, setPaymentModalText }}
          >
            {children}
          </PaymentModalTextContext>
        </PaymentModalContext>
      </UsePaymentMethodContext>
    </PaymentMethodContext>
  );
};

export default ContextProvider;
