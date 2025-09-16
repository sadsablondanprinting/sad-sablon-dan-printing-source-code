"use client";

import Cookies from "js-cookie";

import { redirect } from "next/navigation";

import { useState } from "react";

import InputData from "@/components/sign-in/InputData";

import createClient from "@/utils/supabase/client";

const SignInForm = () => {
  const supabase = createClient();

  const [user, setUser] = useState({
    username: "",
    password: "",
  });

  const handleInput = (e) =>
    setUser((previousData) => ({
      ...previousData,
      [e.target.id]: e.target.value,
    }));

  return (
    <div className="px-8 py-16 place-items-center">
      <form
        className="rounded-md space-y-16 p-8 w-full max-w-120 bg-gray-300"
        onSubmit={async (e) => {
          e.preventDefault();

          const response = await supabase
            .from("users")
            .select("*")
            .eq("username", "admin")
            .limit(1);

          if (response.data.length === 0) return;

          if (
            response.data[0].username === user.username &&
            response.data[0].password === user.password
          ) {
            Cookies.set(
              "user",
              JSON.stringify({
                authId: response.data[0].authId,
                username: response.data[0].username,
                email: response.data[0].email,
              })
            );

            redirect("/");
          }
        }}
      >
        <h1 className="text-2xl text-center font-bold">Admin</h1>

        <div className="grid gap-8">
          <InputData
            id="username"
            name="Username"
            type="text"
            value={user.username}
            onHandleInput={handleInput}
          />

          <InputData
            id="password"
            name="Password"
            type="password"
            value={user.password}
            onHandleInput={handleInput}
          />
        </div>

        <div className="text-center">
          <button
            className="px-8 py-1 rounded text-white text-lg font-medium cursor-pointer bg-gray-500 hover:bg-gray-700 active:bg-gray-900 focus:outline-2 focus:outline-gray-900"
            type="submit"
          >
            Masuk
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignInForm;
