import React from "react";
import SignIn from "../signin/signIn";
import { auth } from "@/auth";
import Link from "next/link";
import SignOut from "../signout/signout";

const Page = async () => {
  const session = await auth();

  if(session?.user){
   return <div className="flex flex-col item-center">
    <Link href="/user-info">User Info</Link>
    <SignOut />
   </div>
  }

  return (
    <div>
      <SignIn />
    </div>
  );
};

export default Page;
