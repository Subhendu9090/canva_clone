"use client";

import { Crown, Loader } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import { saveDesign } from "@/services/design-service";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

function Banner() {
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
      console.log(res)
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
    <div className=" rounded-xl overflow-hidden bg-gradient-to-r from-[#00c4cc] via-[#8b3dff] to-[#5533ff] text-white p-4 justify-center flex flex-col items-center sm:p-6 md:p-8 w-full  ">
      <div className="flex flex-col sm:flex-row justify-center items-center mb-2 sm:mb-4 ">
        <Crown className="text-yellow-300" size={48} />
        <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium ml-2">
          Create Innovative Designs
        </span>
      </div>
      <h2 className="text-sm font-bold md:text-lg">
        Design eye-catching design that get more views{" "}
      </h2>
      <Button
        onClick={handelCreateNewDesign}
        className=" bg-white hover:bg-gray-200 mt-4 text-[#8b3dff]"
      >
        {loading ? <Loader /> : "Start Design"}
      </Button>
    </div>
  );
}

export default Banner;
