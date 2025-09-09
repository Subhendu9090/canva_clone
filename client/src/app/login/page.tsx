"use client"
import LoginCard from "@/components/loginPage/LoginCard";
import React from "react";

function Login() {
  return (
    <div className=" min-h-screen w-full  relative">
      <div className=" w-full min-h-screen flex justify-center items-center"
        style={{
          backgroundImage: `url("https://i0.wp.com/picjumbo.com/wp-content/uploads/abstract-modern-futuristic-3d-website-background-free-image.jpeg?w=2210&quality=70")`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >

        <div className=" absolute text-white font-bold z-10 text-2xl left-4 top-4 ">
         LOGO
        </div>
        <div className=" w-full bg-black/70 absolute h-full "/>
        <div className="z-10">
          <LoginCard/>
        </div>
      </div>
    </div>
  );
}

export default Login;
