"use client";

import { useState } from "react";

import {
  TransactionsContext,
  UseGetTransactionsContext,
  PostTransactionModalContext,
  PostTransactionModalTextContext,
  UsePostTransactionContext,
  PutTransactionModalContext,
  PutTransactionModalTextContext,
  UsePutTransactionContext,
  DeleteTransactionModalContext,
  DeleteTransactionModalTextContext,
  UseDeleteTransactionContext,
} from "@/contexts/admin/transactions/Context";

const ContextProvider = ({ children }) => {
  const initialTextValue = {
    uuid: "",
    name: "",
    quantity: "",
    created_at: "",
    updated_at: "",
  };

  const [transactions, setTransactions] = useState([]);

  const [useGetTransactions, setUseGetTransactions] = useState(false);

  const [postTransactionModal, setPostTransactionModal] = useState(false);
  const [postTransactionModalText, setPostTransactionModalText] =
    useState(initialTextValue);
  const [usePostTransaction, setUsePostTransaction] = useState(false);

  const [putTransactionModal, setPutTransactionModal] = useState(false);
  const [putTransactionModalText, setPutTransactionModalText] =
    useState(initialTextValue);
  const [usePutTransaction, setUsePutTransaction] = useState(false);

  const [deleteTransactionModal, setDeleteTransactionModal] = useState(false);
  const [deleteTransactionModalText, setDeleteTransactionModalText] =
    useState(initialTextValue);
  const [useDeleteTransaction, setUseDeleteTransaction] = useState(false);

  return (
    <TransactionsContext value={{ transactions, setTransactions }}>
      <UseGetTransactionsContext
        value={{ useGetTransactions, setUseGetTransactions }}
      >
        <PostTransactionModalContext
          value={{ postTransactionModal, setPostTransactionModal }}
        >
          <PostTransactionModalTextContext
            value={{ postTransactionModalText, setPostTransactionModalText }}
          >
            <UsePostTransactionContext
              value={{ usePostTransaction, setUsePostTransaction }}
            >
              <PutTransactionModalContext
                value={{ putTransactionModal, setPutTransactionModal }}
              >
                <PutTransactionModalTextContext
                  value={{
                    putTransactionModalText,
                    setPutTransactionModalText,
                  }}
                >
                  <UsePutTransactionContext
                    value={{ usePutTransaction, setUsePutTransaction }}
                  >
                    <DeleteTransactionModalContext
                      value={{
                        deleteTransactionModal,
                        setDeleteTransactionModal,
                      }}
                    >
                      <DeleteTransactionModalTextContext
                        value={{
                          deleteTransactionModalText,
                          setDeleteTransactionModalText,
                        }}
                      >
                        <UseDeleteTransactionContext
                          value={{
                            useDeleteTransaction,
                            setUseDeleteTransaction,
                          }}
                        >
                          {children}
                        </UseDeleteTransactionContext>
                      </DeleteTransactionModalTextContext>
                    </DeleteTransactionModalContext>
                  </UsePutTransactionContext>
                </PutTransactionModalTextContext>
              </PutTransactionModalContext>
            </UsePostTransactionContext>
          </PostTransactionModalTextContext>
        </PostTransactionModalContext>
      </UseGetTransactionsContext>
    </TransactionsContext>
  );
};

export default ContextProvider;
