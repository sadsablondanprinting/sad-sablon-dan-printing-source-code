"use client";

import { use, useEffect } from "react";

import {
  PostItemModalTextContext,
  UsePostItemContext,
  UseGetItemsContext,
  PostItemModalContext,
} from "@/contexts/admin/items/Context";

import createClient from "@/utils/supabase/client";

const UsePostItem = () => {
  const { postItemModalText, setPostItemModalText } = use(
    PostItemModalTextContext
  );
  const { usePostItem, setUsePostItem } = use(UsePostItemContext);
  const { setUseGetItems } = use(UseGetItemsContext);
  const { setPostItemModal } = use(PostItemModalContext);

  useEffect(() => {
    const fetchData = async () => {
      if (!usePostItem) return;

      const supabase = createClient();

      const response = await supabase.from("items").insert({
        name: postItemModalText.name,
        quantity: postItemModalText.quantity,
        created_at: new Date(),
        updated_at: new Date(),
      });

      if (response.error) {
        console.error(response.error.message);

        setUsePostItem(false);

        return;
      }

      if (response.status >= 200 && response.status < 300) {
        setUseGetItems(true);
      }

      setPostItemModalText({
        uuid: "",
        name: "",
        quantity: "",
        created_at: "",
        updated_at: "",
      });

      setPostItemModal(false);

      setUsePostItem(false);

      return;
    };
    fetchData();

    return () => {};
  }, [usePostItem]);
};

export default UsePostItem;
