"use client";

import { use, useEffect } from "react";

import {
  PostTransactionModalTextContext,
  UsePostTransactionContext,
  UseGetTransactionsContext,
  PostTransactionModalContext,
} from "@/contexts/admin/transactions/Context";

import createClient from "@/utils/supabase/client";

const UsePostTransaction = () => {
  const { postTransactionModalText, setPostTransactionModalText } = use(
    PostTransactionModalTextContext
  );
  const { usePostTransaction, setUsePostTransaction } = use(
    UsePostTransactionContext
  );
  const { setUseGetTransactions } = use(UseGetTransactionsContext);
  const { setPostTransactionModal } = use(PostTransactionModalContext);

  useEffect(() => {
    const fetchData = async () => {
      if (!usePostTransaction) return;

      const supabase = createClient();

      let response;

      response = await supabase
        .from("items")
        .select("*")
        .eq("name", postTransactionModalText.name)
        .gte("quantity", postTransactionModalText.quantity)
        .single();

      if (response.status < 200 || response.status >= 300) {
        console.error(response.error.message);

        setUsePostTransaction(false);

        return;
      }

      response = await supabase
        .from("items")
        .update({
          quantity: response.data.quantity - postTransactionModalText.quantity,
          updated_at: new Date(),
        })
        .eq("name", postTransactionModalText.name)
        .gte("quantity", postTransactionModalText.quantity);

      if (response.status < 200 || response.status >= 300) {
        console.error(response.error.message);

        setUsePostTransaction(false);

        return;
      }

      response = await supabase.from("transactions").insert({
        name: postTransactionModalText.name,
        quantity: postTransactionModalText.quantity,
        created_at: new Date(),
        updated_at: new Date(),
      });

      if (response.error) {
        console.error(response.error.message);

        setUsePostTransaction(false);

        return;
      }

      if (response.status >= 200 && response.status < 300) {
        setUseGetTransactions(true);
      }

      setPostTransactionModalText({
        uuid: "",
        name: "",
        quantity: "",
        created_at: "",
        updated_at: "",
      });

      setPostTransactionModal(false);

      setUsePostTransaction(false);

      return;
    };
    fetchData();

    return () => {};
  }, [usePostTransaction]);
};

export default UsePostTransaction;
