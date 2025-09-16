"use client";

import Cookies from "js-cookie";

import Link from "next/link";

import { use } from "react";

import { PrintingServicesContext } from "@/contexts/home/printing-services/Context";
import { ScreenPrintingServicesContext } from "@/contexts/home/screen-printing-services/Context";

import UseGetPrintingServices from "@/hooks/home/printing-services/UseGetPrintingServices";
import UseGetScreenPrintingServices from "@/hooks/home/screen-printing-services/UseGetScreenPrintingServices";

import SignOutButton from "@/components/header-and-footer/SignOutButton";
import ShoppingCart from "@/components/svg/ShoppingCart";

const ShoppingCartNavbar = () => {
  const user = JSON.parse(Cookies.get("user") || "{}");

  const { printingServices } = use(PrintingServicesContext);
  const { screenPrintingServices } = use(ScreenPrintingServicesContext);

  UseGetPrintingServices();
  UseGetScreenPrintingServices();

  const itemsLength =
    printingServices.filter((item) => item.checked && item.quantity_to_buy > 0)
      .length +
    screenPrintingServices.filter(
      (item) => item.checked && item.quantity_to_buy > 0
    ).length;

  return (
    <>
      <Link href="/">Beranda</Link>

      {user.username !== "admin" || user.email !== "admin@gmail.com" ? (
        <Link href="/sign-in">Admin</Link>
      ) : (
        <SignOutButton />
      )}

      {user.username !== "admin" || user.email !== "admin@gmail.com" ? (
        <Link className="relative cursor-pointer" href="/shopping-cart">
          <p className="absolute -top-3 -right-2 text-sm font-[arial]">
            {itemsLength || ""}
          </p>

          <ShoppingCart size={28} className="" />
        </Link>
      ) : (
        ""
      )}
    </>
  );
};

export default ShoppingCartNavbar;
