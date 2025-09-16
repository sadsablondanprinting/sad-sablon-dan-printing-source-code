"use client";

import { use, useEffect } from "react";

import {
  DeleteTransactionModalTextContext,
  UseDeleteTransactionContext,
  UseGetTransactionsContext,
  DeleteTransactionModalContext,
} from "@/contexts/admin/transactions/Context";

import createClient from "@/utils/supabase/client";

const UseDeleteTransaction = () => {
  const { deleteTransactionModalText, setDeleteTransactionModalText } = use(
    DeleteTransactionModalTextContext
  );
  const { useDeleteTransaction, setUseDeleteTransaction } = use(
    UseDeleteTransactionContext
  );
  const { setUseGetTransactions } = use(UseGetTransactionsContext);
  const { setDeleteTransactionModal } = use(DeleteTransactionModalContext);

  useEffect(() => {
    const fetchData = async () => {
      if (!useDeleteTransaction) return;

      const supabase = createClient();

      const response = await supabase
        .from("transactions")
        .delete()
        .eq("uuid", deleteTransactionModalText.uuid);

      if (response.error) {
        console.error(response.error.message);

        setUseDeleteTransaction(false);

        return;
      }

      if (response.status >= 200 && response.status < 300) {
        setUseGetTransactions(true);
      }

      setDeleteTransactionModalText({
        uuid: "",
        name: "",
        quantity: "",
        created_at: "",
        updated_at: "",
      });

      setDeleteTransactionModal(false);

      setUseDeleteTransaction(false);

      return;
    };
    fetchData();

    return () => {};
  }, [useDeleteTransaction]);
};

export default UseDeleteTransaction;
