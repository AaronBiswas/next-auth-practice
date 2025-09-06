"use client";
import { logout } from "@/lib/actions/authactions";
import React from "react";

const SignOut: React.FC = () => {
  return (
    <div>
      <div className="flex flex-col items-center gap-4">
        <p className="text-xl">Signout of the app</p>
        <button
          onClick={() => {
            logout();
          }}
          className="bg-white border rounded text-black hover:bg-gray-300 cursor-pointer"
        >
          Signout
        </button>
      </div>
    </div>
  );
};

export default SignOut;
