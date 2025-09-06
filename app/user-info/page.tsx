import React from "react";
import SignIn from "../signin/signIn";
import { auth } from "@/auth";

const Page = async () => {
  const session = await auth();

  if(session?.user){
    return <div className="flex flex-col items-center gap-2 text-xl">
        <p>User: {session.user.name}</p>
        <p>Email: {session.user.email}</p>
        <p>Status: Logged In</p>
    </div>
  }

  return (
    <div>
      <SignIn />
    </div>
  );
};

export default Page;
