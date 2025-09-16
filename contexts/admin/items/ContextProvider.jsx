"use client";

import { useState } from "react";

import {
  ItemsContext,
  UseGetItemsContext,
  PostItemModalContext,
  PostItemModalTextContext,
  UsePostItemContext,
  PutItemModalContext,
  PutItemModalTextContext,
  UsePutItemContext,
  DeleteItemModalContext,
  DeleteItemModalTextContext,
  UseDeleteItemContext,
} from "@/contexts/admin/items/Context";

const ContextProvider = ({ children }) => {
  const initialTextValue = {
    uuid: "",
    name: "",
    quantity: "",
    created_at: "",
    updated_at: "",
  };

  const [items, setItems] = useState([]);

  const [useGetItems, setUseGetItems] = useState(false);

  const [postItemModal, setPostItemModal] = useState(false);
  const [postItemModalText, setPostItemModalText] = useState(initialTextValue);
  const [usePostItem, setUsePostItem] = useState(false);

  const [putItemModal, setPutItemModal] = useState(false);
  const [putItemModalText, setPutItemModalText] = useState(initialTextValue);
  const [usePutItem, setUsePutItem] = useState(false);

  const [deleteItemModal, setDeleteItemModal] = useState(false);
  const [deleteItemModalText, setDeleteItemModalText] =
    useState(initialTextValue);
  const [useDeleteItem, setUseDeleteItem] = useState(false);

  return (
    <ItemsContext value={{ items, setItems }}>
      <UseGetItemsContext value={{ useGetItems, setUseGetItems }}>
        <PostItemModalContext value={{ postItemModal, setPostItemModal }}>
          <PostItemModalTextContext
            value={{ postItemModalText, setPostItemModalText }}
          >
            <UsePostItemContext value={{ usePostItem, setUsePostItem }}>
              <PutItemModalContext value={{ putItemModal, setPutItemModal }}>
                <PutItemModalTextContext
                  value={{ putItemModalText, setPutItemModalText }}
                >
                  <UsePutItemContext value={{ usePutItem, setUsePutItem }}>
                    <DeleteItemModalContext
                      value={{ deleteItemModal, setDeleteItemModal }}
                    >
                      <DeleteItemModalTextContext
                        value={{ deleteItemModalText, setDeleteItemModalText }}
                      >
                        <UseDeleteItemContext
                          value={{ useDeleteItem, setUseDeleteItem }}
                        >
                          {children}
                        </UseDeleteItemContext>
                      </DeleteItemModalTextContext>
                    </DeleteItemModalContext>
                  </UsePutItemContext>
                </PutItemModalTextContext>
              </PutItemModalContext>
            </UsePostItemContext>
          </PostItemModalTextContext>
        </PostItemModalContext>
      </UseGetItemsContext>
    </ItemsContext>
  );
};

export default ContextProvider;
