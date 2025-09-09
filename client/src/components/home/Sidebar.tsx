"use client";

import { saveDesign } from "@/services/design-service";
import { Box, File, Home, Loader, Plus } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const navItems = [
  {
    name: "Home",
    icon: Home,
    link: "#",
  },
  {
    name: "Projects",
    icon: File,
    link: "/projects",
  },
  {
    name: "Billing",
    icon: Box,
    link: "#",
  },
];

function Sidebar() {
  const { data } = useSession();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  async function handelCreateNewDesign() {
    if (loading) {
      return;
    }
    try {
      setLoading(true);
      const initialData = {
        name: "Untitled design - Youtube Thumbnail",
        canvasData: null,
        width: 825,
        height: 465,
        category: "Youtube_thumbnail",
      };
      const res = await saveDesign(initialData, data.accessToken, null);
      console.log(res);
      console.log("Navigating to: ", `/editor/${res?.data?._id}`);
      if (res.data) {
        router.push(`/editor/${res?.data?._id}`);
      }
    } catch (error) {
      console.log("Error", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className=" w-[72px] bg-[#f8f8fc] border-r fixed h-full py-8 flex flex-col items-center ">
      <div
        onClick={handelCreateNewDesign}
        className=" flex flex-col items-center mb-8"
      >
        <div className=" rounded-full p-3 bg-pink-400">
          {loading ? <Loader /> : <Plus className=" w-6 h-6 text-white" />}
        </div>
        <span className="text-sm">Create</span>
      </div>

      <div className=" flex flex-col">
        {navItems.map((item, i) => (
          <Link
            href={item.link}
            key={i}
            className=" flex flex-col items-center mb-8"
          >
            <div>
              <item.icon className=" w-6 h-6 text-black" />
            </div>
            <span className="text-xs">{item.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
