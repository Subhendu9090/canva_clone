"use client";
import {
  BellElectric,
  ChevronLeft,
  LucideIcon,
  MoveLeft,
  Pencil,
  Settings,
  Star,
  Text as TextIcon,
  Upload,
} from "lucide-react";
import React, { ReactNode, useState } from "react";
import Elements from "./secondSidebar/Elements";
import Text from "./secondSidebar/Text";
import Uploads from "./secondSidebar/Uploads";
import Draw from "./secondSidebar/Draw";
import Ai from "./secondSidebar/Ai";
import Setting from "./secondSidebar/setthing";

interface NavItem {
  name: string;
  icon: LucideIcon;
  render: () => ReactNode;
}

function Sidebar() {
  const navItems: NavItem[] = [
    {
      name: "Elements",
      icon: BellElectric,
      render: () => <Elements />,
    },
    {
      name: "Text",
      icon: TextIcon,
      render: () => <Text />,
    },
    {
      name: "Uploads",
      icon: Upload,
      render: () => <Uploads />,
    },
    {
      name: "Draw",
      icon: Pencil,
      render: () => <Draw />,
    },
    {
      name: "AI",
      icon: Star,
      render: () => <Ai />,
    },
    {
      name: "Settings",
      icon: Settings,
      render: () => <Setting />,
    },
  ];
  const [selectedItem, setSelectedItem] = useState<NavItem | null>(null);

  return (
    <div className=" flex space-y-4 ">
      <aside className=" flex flex-col py-4 px-2 border-r-2">
        {navItems.map((item, i) => (
          <div
            key={i}
            onClick={() =>
              setSelectedItem((prev) =>
                prev?.name === item.name ? null : item
              )
            }
            className=" flex flex-col items-center mb-8"
          >
            <div>
              <item.icon className=" w-5 h-5 text-black" />
            </div>
            <span className="text-xs">{item.name}</span>
          </div>
        ))}
      </aside>
      <div
        className={`${
          selectedItem ? "relative w-[320px]" : "hidden"
        }  p-3 flex transition duration-500`}
      >
        <div className=" flex flex-col gap-4 w-full  ">
          <div className=" flex gap-2 border-b-2 border-gray-300 w-full py-2 ">
            <ChevronLeft
              onClick={() => setSelectedItem(null)}
              className="w-5 h-5"
            />
            <span>{selectedItem?.name}</span>
          </div>
          <div>{selectedItem?.render()}</div>
        </div>
        <div
          onClick={() => setSelectedItem(null)}
          className=" bg-gray-600 rounded-4xl absolute transition-all duration-500 -right-3 top-[50%] z-20"
        >
          <ChevronLeft className="text-white" size={26} />
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
