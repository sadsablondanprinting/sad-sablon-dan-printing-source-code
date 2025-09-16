"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <>
      {/* <Link
        href="/admin/items"
        className={
          pathname === "/admin/items"
            ? "p-4 bg-gray-300 text-lg hover:font-medium"
            : "p-4 bg-gray-200 text-lg hover:font-medium"
        }
      >
        Barang
      </Link>

      <Link
        href="/admin/transactions"
        className={
          pathname === "/admin/transactions"
            ? "p-4 bg-gray-300 text-lg hover:font-medium"
            : "p-4 bg-gray-200 text-lg hover:font-medium"
        }
      >
        Transaksi
      </Link> */}

      <Link
        href="/admin/printing-services"
        className={
          pathname === "/admin/printing-services"
            ? "p-4 bg-gray-300 text-lg hover:font-medium"
            : "p-4 bg-gray-200 text-lg hover:font-medium"
        }
      >
        Jasa Cetak
      </Link>

      <Link
        href="/admin/screen-printing-services"
        className={
          pathname === "/admin/screen-printing-services"
            ? "p-4 bg-gray-300 text-lg hover:font-medium"
            : "p-4 bg-gray-200 text-lg hover:font-medium"
        }
      >
        Jasa Sablon
      </Link>
    </>
  );
};

export default Sidebar;
