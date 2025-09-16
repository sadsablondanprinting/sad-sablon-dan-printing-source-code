"use client";

import { use, useEffect } from "react";

import {
  TransactionsContext,
  UseGetTransactionsContext,
} from "@/contexts/admin/transactions/Context";

import createClient from "@/utils/supabase/client";

const UseGetTransactions = () => {
  const { setTransactions } = use(TransactionsContext);
  const { useGetTransactions, setUseGetTransactions } = use(
    UseGetTransactionsContext
  );

  useEffect(() => {
    setUseGetTransactions(true);

    return () => {};
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      if (!useGetTransactions) return;

      const supabase = createClient();

      const response = await supabase.from("transactions").select("*");

      if (response.error) {
        console.error(response.error.message);

        setUseGetTransactions(false);

        return;
      }

      if (response.status >= 200 && response.status < 300) {
        setTransactions(response.data);
      }

      setUseGetTransactions(false);

      return;
    };
    fetchData();

    return () => {};
  }, [useGetTransactions]);
};

export default UseGetTransactions;
