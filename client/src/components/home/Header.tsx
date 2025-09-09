"use client";

import { LogOut, Search } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import { Button } from "../ui/button";

function Header() {
  const { data  } = useSession();

  return (
    <header className=" relative flex justify-center items-center border-b-2 border-gray-300 p-2  ">
      <div className=" relative border rounded-xl border-gray-400 hover:border-gray-500 px-4 py-2 group">
        <Search className=" absolute text-gray-400 group-hover:text-gray-500 " />
        <input
          placeholder="Search Your Project"
          type="text"
          className=" border-gray-300 rounded-lg outline-none border-none ml-8 "
        />
      </div>
      <div className="absolute right-2 cursor-pointer  group ">
        <div className=" flex justify-center items-center gap-2">
          {data?.user?.image ? (
            <Image
              width={32}
              height={32}
              alt="User"
              src={data?.user?.image}
              className=" rounded-full"
            />
          ) : (
            "U"
          )}
          {data?.user?.name ? <p>{data?.user?.name}</p> : "User"}
        </div>
        <div className="absolute w-full hidden group-hover:block">
          <Button className="w-full" onClick={()=>signOut()}>
            <LogOut />
            <span>Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;
