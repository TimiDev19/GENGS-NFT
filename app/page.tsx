"use client"
import InfiniteCarousel from "@/components/Carousel";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false)
    }, 4000)
  })
  return (
    <div className=" text-red-500">
      {
        isLoading ?
          (
            <div className=' h-[100vh] w-full flex items-center justify-center bg-black'>
              <div className=' w-fit'>
                <h1 className=' font-bold text-[40px] md:text-7xl text-red-500'>GENGS</h1>
                <div className=' underlineanimation h-[3px] bg-red-500'></div>
              </div>
            </div>
          ) : (<div>
            <InfiniteCarousel />
            <div className=" w-full flex flex-col items-center justify-center mt-[20px]">
              <h1 className=" text-red-500 font-bold text-center text-[50px] lg:text-[80px]">GENGSONETH</h1>
              <p className=" mb-[50px]">Get your whitelist by completing your quests</p>

              <Image
                src={"/logo.jpg"}
                alt=""
                width={200}
                height={400}
                className=" rounded-full mb-[50px]"
              />

              <Link href={"/form"} className=" uppercase text-[24px] text-black bg-red-500 px-[30px] py-[5px] rounded-lg ease-in-out duration-500 hover:text-red-500 hover:bg-transparent focus:outline-none">Begin quest</Link>
            </div>
          </div>)
      }
    </div>
  );
}
