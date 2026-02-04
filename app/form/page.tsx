"use client"
import InfiniteCarousel from '@/components/Carousel'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'

const page = () => {
    const [username, setUsername] = useState("");
    const [repostLink, setRepostLink] = useState("");
    const [ethAddress, setEthAddress] = useState("");
  
    // const handleSubmit = async (e) => {
    //   e.preventDefault();
  
    //   await fetch("https://script.google.com/macros/s/AKfycbx_2TcmiNdk9iRRB5InfdphydVDiOdAmjVOKvAIVPxpKHiChu48qZSoT0s2nLIb1S5uGw/exec", {
    //     method: "POST",
    //     body: JSON.stringify({
    //       username,
    //       repostLink,
    //       ethAddress,
    //     }),
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //   });
  
    //   alert("Quest completed 🚀");
    // };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
      
        const params = new URLSearchParams({
          username,
          repostLink,
          ethAddress,
        });
      
        await fetch(
          `https://script.google.com/macros/s/AKfycbz3gPDBuXmNVkilX3bw5rDTRDZMMzvhuJEXOkGJZbTr6iFUbMzMamGsP2Xdk_a4HlOIwA/exec?${params.toString()}`
        );
      
        alert("Quest completed 🚀");
      };
      
    return (
        <div className='flex flex-col items-center justify-center'>
            <Link  href={"/"}>
            <Image
                src={"/text-logo.jpg"}
                height={200}
                width={600}
                alt=''
                className=' mb-[10px]'
            />
            </Link>
            <p className=' mb-[50px] text-center'>
                Born from the shadows of the unknown
                raised sane, forced to be insane
                xxx geng coming on megaeth
            </p>

            <InfiniteCarousel />

            <form action="" className=' w-[90%] lg:w-[60%] mb-[80px] flex flex-col items-center justify-center'>
                <div className=' w-[80%] flex items-center justify-between mb-[20px]'>
                    <h1 className=' text-[18px]'>Follow our X</h1>
                    <Link target='_blank' href={"https://x.com/gengsoneth"} className=" cursor-pointer uppercase text-[18px] text-black bg-red-500 px-[30px] py-[5px] rounded-lg ease-in-out duration-500 hover:text-red-500 hover:bg-transparent focus:outline-none">GO</Link>
                </div>
                <input required type="text" placeholder='Enter your X username' className='mb-[20px] p-2 border border-red-500 rounded-2xl focus:outline-none w-[80%] mx-auto' value={username}
        onChange={(e) => setUsername(e.target.value)}/>
                <div className=' w-[80%] flex items-center justify-between mb-[20px]'>
                    <h1 className=' text-[18px]'>Like our post on X</h1>
                    <Link target='_blank' href={"https://x.com/gengsoneth/status/2017596407910175196"} className=" cursor-pointer uppercase text-[18px] text-black bg-red-500 px-[30px] py-[5px] rounded-lg ease-in-out duration-500 hover:text-red-500 hover:bg-transparent focus:outline-none">GO</Link>
                </div>
                <div className=' w-[80%] flex items-center justify-between mb-[20px]'>
                    <h1 className=' text-[18px]'>Repost our post on X</h1>
                    <Link target='_blank' href={"https://x.com/gengsoneth/status/2017596407910175196"} className=" cursor-pointer uppercase text-[18px] text-black bg-red-500 px-[30px] py-[5px] rounded-lg ease-in-out duration-500 hover:text-red-500 hover:bg-transparent focus:outline-none">GO</Link>
                </div>
                <input required type="text" placeholder='Enter your repost link' className='mb-[20px] p-2 border border-red-500 rounded-2xl focus:outline-none w-[80%] mx-auto' value={repostLink} onChange={(e) => setRepostLink(e.target.value)}/>
                <div className=' w-[80%] flex items-center justify-between mb-[20px]'>
                    <h1 className=' text-[18px]'>Comment on our X post</h1>
                    <Link target='_blank' href={"https://x.com/gengsoneth/status/2017596407910175196"} className=" cursor-pointer uppercase text-[18px] text-black bg-red-500 px-[30px] py-[5px] rounded-lg ease-in-out duration-500 hover:text-red-500 hover:bg-transparent focus:outline-none">GO</Link>
                </div>
                {/* <input required type="text" placeholder='Enter your ETH wallet' className='mb-[20px] p-2 border border-red-500 rounded-2xl focus:outline-none w-[80%] mx-auto' /> */}
                <input required type="text" placeholder='Enter your ETH address (e.g Ox...)' className='mb-[20px] p-2 border border-red-500 rounded-2xl focus:outline-none w-[80%] mx-auto'  value={ethAddress}
        onChange={(e) => setEthAddress(e.target.value)}/>
                <button onClick={handleSubmit} className=" cursor-pointer uppercase text-[24px] text-black bg-red-500 px-[30px] py-[5px] rounded-lg ease-in-out duration-500 hover:text-red-500 hover:bg-transparent focus:outline-none">Finish quest</button>
            </form>
        </div>
    )
}

export default page