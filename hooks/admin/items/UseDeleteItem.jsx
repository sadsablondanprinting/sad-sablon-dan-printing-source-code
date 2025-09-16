"use client";

import { use, useEffect } from "react";

import {
  DeleteItemModalTextContext,
  UseDeleteItemContext,
  UseGetItemsContext,
  DeleteItemModalContext,
} from "@/contexts/admin/items/Context";

import createClient from "@/utils/supabase/client";

const UseDeleteItem = () => {
  const { deleteItemModalText, setDeleteItemModalText } = use(
    DeleteItemModalTextContext
  );
  const { useDeleteItem, setUseDeleteItem } = use(UseDeleteItemContext);
  const { setUseGetItems } = use(UseGetItemsContext);
  const { setDeleteItemModal } = use(DeleteItemModalContext);

  useEffect(() => {
    const fetchData = async () => {
      if (!useDeleteItem) return;

      const supabase = createClient();

      const response = await supabase
        .from("items")
        .delete()
        .eq("uuid", deleteItemModalText.uuid);

      if (response.error) {
        console.error(response.error.message);

        setUseDeleteItem(false);

        return;
      }

      if (response.status >= 200 && response.status < 300) {
        setUseGetItems(true);
      }

      setDeleteItemModalText({
        uuid: "",
        name: "",
        quantity: "",
        created_at: "",
        updated_at: "",
      });

      setDeleteItemModal(false);

      setUseDeleteItem(false);

      return;
    };
    fetchData();

    return () => {};
  }, [useDeleteItem]);
};

export default UseDeleteItem;
