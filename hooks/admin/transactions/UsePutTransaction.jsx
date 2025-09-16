"use client";

import { use, useEffect } from "react";

import {
  PutTransactionModalTextContext,
  UsePutTransactionContext,
  UseGetTransactionsContext,
  PutTransactionModalContext,
} from "@/contexts/admin/transactions/Context";

import createClient from "@/utils/supabase/client";

const UsePutTransaction = () => {
  const { putTransactionModalText, setPutTransactionModalText } = use(
    PutTransactionModalTextContext
  );
  const { usePutTransaction, setUsePutTransaction } = use(
    UsePutTransactionContext
  );
  const { setUseGetTransactions } = use(UseGetTransactionsContext);
  const { setPutTransactionModal } = use(PutTransactionModalContext);

  useEffect(() => {
    const fetchData = async () => {
      if (!usePutTransaction) return;

      const supabase = createClient();

      const response = await supabase
        .from("transactions")
        .update({
          name: putTransactionModalText.name,
          quantity: putTransactionModalText.quantity,
          updated_at: new Date(),
        })
        .eq("uuid", putTransactionModalText.uuid);

      if (response.error) {
        console.error(response.error.message);

        setUsePutTransaction(false);

        return;
      }

      if (response.status >= 200 && response.status < 300) {
        setUseGetTransactions(true);
      }

      setPutTransactionModalText({
        uuid: "",
        name: "",
        quantity: "",
        created_at: "",
        updated_at: "",
      });

      setPutTransactionModal(false);

      setUsePutTransaction(false);

      return;
    };
    fetchData();

    return () => {};
  }, [usePutTransaction]);
};

export default UsePutTransaction;
