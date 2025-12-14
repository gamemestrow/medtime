import React from "react";
import MedTabs from "./MedTabs";
import Link from "next/link";

const DashSidebar = () => {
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
