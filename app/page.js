import React from "react";
import DashHeader from "./components/dashboard/DashHeader";
import DashMain from "./components/dashboard/DashMain";
import DashSidebar from "./components/dashboard/DashSidebar";

const page = () => {
    

    return (
        <div className="w-full h-screen grid grid-flow-col grid-rows-8 grid-cols-9 gap-4">
            <div className="row-span-8 col-span-2 ...">
                <DashSidebar />
            </div>
            <div className="col-span-6 flex items-center justify-center ...">
                <DashHeader />
            </div>
            <div className="col-span-7 row-span-7 ...">
                <DashMain />
            </div>
        </div>
    );
};

export default page;
