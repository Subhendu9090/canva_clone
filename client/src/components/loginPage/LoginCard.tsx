import React from "react";
import { Button } from "../ui/button";
import { LogIn } from "lucide-react";
import { signIn } from "next-auth/react";

function LoginCard() {
  return (
    <div className=" bg-white rounded-2xl p-8 flex flex-col items-center justify-center shadow-2xl w-md">
      <div className="text-black text-3xl font-bold mb-2">Jump back in!</div>
      <div className=" text-gray-500 mb-6">Sign in to continue to Canva</div>
      <Button
        variant={"outline"}
        className=" w-full transition duration-300 group hover:border-pink-400"
        onClick={() => signIn("google")}
      >
        <LogIn className=" group-hover:scale-105 group-hover:mr-2 font-bold group-hover:text-pink-400" />
        <span className=" group-hover:scale-105 font-bold group-hover:text-pink-400">
          Continue With Google
        </span>
      </Button>
    </div>
  );
}

export default LoginCard;
