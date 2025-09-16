"use client";

import Cookies from "js-cookie";

import Link from "next/link";

const SignOutButton = () => {
  return (
    <>
      <Link href="/admin/printing-services">Admin</Link>

      <button
        className="cursor-pointer hover:font-medium"
        type="button"
        onClick={() => {
          Cookies.remove("user");

          location.href = "/";
        }}
      >
        Keluar
      </button>
    </>
  );
};

export default SignOutButton;
