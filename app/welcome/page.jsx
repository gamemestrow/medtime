import React from "react";
import WelcomeHead from "../components/welcome/WelcomeHead.jsx";
import WelcSection from "../components/welcome/WelcSection.jsx";
import WelcWork from "../components/welcome/WelcWork.jsx";
import Btn from "../components/welcome/Btn.jsx";

const page = () => {
    return (
        <div className="w-full h-full ">
            <WelcomeHead />
            <div className="flex flex-col gap-20">
                <WelcSection />
                <WelcWork />
                <Btn />
            </div>
        </div>
    );
};

export default page;
