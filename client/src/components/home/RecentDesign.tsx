"use client";
import { getUserDesigns } from "@/services/design-service";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

interface Design {
  _id: string;
  name: string;
  title?: string;
  image?: string;
}

function RecentDesign() {
  const [userDesigns, setUserDesigns] = useState<Design[]>([]);
  const { data } = useSession();
  console.log(data)
  const router = useRouter();
  async function fetchUserDesigns() {
    if (!data) {
      return
    }
    try {
      const result = await getUserDesigns(data?.accessToken || "");
      console.log("Result", result);
      if (result.success) {
        setUserDesigns(result?.data);
      }
    } catch (error) {
      console.log("Error", error);
    }
  }

  useEffect(() => {
    fetchUserDesigns();
  }, [data]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Recent Designs</h2>
      <div
        className="grid grid-cols-1 
      sm:grid-cols-2 md:grid-cols-3 gap-6"
      >
        {userDesigns.length === 0 && (
          <h1 className=" text-center">No Design Found</h1>
        )}
        {userDesigns?.map((design) => (
          <div
            onClick={() => router.push(`/editor/${design?._id}`)}
            key={design?._id}
          >
            <div className="rounded-lg overflow-hidden shadow hover:shadow-lg hover:scale-105 transition-transform duration-300 bg-white mb-2">
              {design?.image ? (
                <Image
                  src={design.image}
                  alt={design.title || "Image"}
                  width={60}
                  height={40}
                  className="w-full h-40 object-cover"
                />
              ) : (
                <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}
            </div>
            <h3 className="text-lg font-medium">{design.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentDesign;
