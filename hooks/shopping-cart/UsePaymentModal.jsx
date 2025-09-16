"use client";

import { use, useEffect } from "react";

import { PaymentModalContext } from "@/contexts/shopping-cart/Context";

const UsePaymentModal = () => {
  const { paymentModal } = use(PaymentModalContext);

  useEffect(() => {
    if (!paymentModal) return;

    const effect = async () => {
      document.body.style.overflowY = "hidden";
    };
    effect();

    return () => (document.body.style.overflowY = "auto");
  }, [paymentModal]);
};

export default UsePaymentModal;
