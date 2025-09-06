"use client"
import { login } from "@/lib/actions/authactions";
import React from "react";

const SignIn: React.FC = () => {
  return (
    <div>
      <div className="flex flex-col items-center gap-4">
        <p className="text-xl">Sign into the app</p>
        <button
          onClick={() => {
            login();
          }}
          className="bg-white border rounded text-black hover:bg-gray-300 cursor-pointer"
        >
          Sign with Github
        </button>
      </div>
    </div>
  );
};

export default SignIn;
