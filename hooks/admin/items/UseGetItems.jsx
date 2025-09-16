"use client";

import { use, useEffect } from "react";

import {
  ItemsContext,
  UseGetItemsContext,
} from "@/contexts/admin/items/Context";

import createClient from "@/utils/supabase/client";

const UseGetItems = () => {
  const { setItems } = use(ItemsContext);
  const { useGetItems, setUseGetItems } = use(UseGetItemsContext);

  useEffect(() => {
    setUseGetItems(true);

    return () => {};
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      if (!useGetItems) return;

      const supabase = createClient();

      const response = await supabase.from("items").select("*");

      if (response.error) {
        console.error(response.error.message);

        setUseGetItems(false);

        return;
      }

      if (response.status >= 200 && response.status < 300) {
        setItems(response.data);
      }

      setUseGetItems(false);

      return;
    };
    fetchData();

    return () => {};
  }, [useGetItems]);
};

export default UseGetItems;
