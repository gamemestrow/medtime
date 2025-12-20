'use client'
import React, { useEffect, useState } from "react";
import MedTabs from "./MedTabs";
import Link from "next/link";
import medicine from "@/lib/models/medicine";

const DashSidebar = () => {
    // const [nameofmed, setnameofmed] = useState({});

    // useEffect(() => {
    //   const getdata = async () => {
    //     const doc = await medicine.find();
    //     console.log(doc);
    //   }
    //   getdata();
    // }, [])
    
    return (
        <div className="w-full h-full flex flex-col items-center p-10 gap-10">
            <div className=" w-full aspect-square rounded-full bg-amber-50"></div>
            <div className="text-3xl">Ayush</div>
            <div className="w-full flex flex-col items-start justify-center">
                <Link href={"/form"} className="w-14 aspect-square bg-gray-500 flex items-center justify-center">
                    +
                </Link>
                <div className="w-full flex flex-col items-center justify-center">
                    <MedTabs />
                    <MedTabs />
                </div>
            </div>
        </div>
    );
};

export default DashSidebar;
