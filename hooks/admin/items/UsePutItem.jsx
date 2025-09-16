"use client";

import { use, useEffect } from "react";

import {
  PutItemModalTextContext,
  UsePutItemContext,
  UseGetItemsContext,
  PutItemModalContext,
} from "@/contexts/admin/items/Context";

import createClient from "@/utils/supabase/client";

const UsePutItem = () => {
  const { putItemModalText, setPutItemModalText } = use(
    PutItemModalTextContext
  );
  const { usePutItem, setUsePutItem } = use(UsePutItemContext);
  const { setUseGetItems } = use(UseGetItemsContext);
  const { setPutItemModal } = use(PutItemModalContext);

  useEffect(() => {
    const fetchData = async () => {
      if (!usePutItem) return;

      const supabase = createClient();

      const response = await supabase
        .from("items")
        .update({
          name: putItemModalText.name,
          quantity: putItemModalText.quantity,
          updated_at: new Date(),
        })
        .eq("uuid", putItemModalText.uuid);

      if (response.error) {
        console.error(response.error.message);

        setUsePutItem(false);

        return;
      }

      if (response.status >= 200 && response.status < 300) {
        setUseGetItems(true);
      }

      setPutItemModalText({
        uuid: "",
        name: "",
        quantity: "",
        created_at: "",
        updated_at: "",
      });

      setPutItemModal(false);

      setUsePutItem(false);

      return;
    };
    fetchData();

    return () => {};
  }, [usePutItem]);
};

export default UsePutItem;
