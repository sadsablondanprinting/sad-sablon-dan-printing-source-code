"use client";

import { use, useEffect } from "react";

import { PaymentMethodContext } from "@/contexts/shopping-cart/Context";

import createClient from "@/utils/supabase/client";

const UsePaymentMethod = () => {
  const { setPaymentMethod } = use(PaymentMethodContext);

  useEffect(() => {
    const effect = async () => {
      const supabase = createClient();

      const response = await supabase.from("payment_method").select("*");

      if (response.error || response.status < 200 || response.status >= 300) {
        console.error(response.error.message);

        return;
      }

      setPaymentMethod(response.data);
    };
    effect();
  }, []);
};

export default UsePaymentMethod;
