import React from "react";
import Backbtn from "../components/general/Backbtn";
import FormMain from "../components/form/FormMain";

const page = () => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center gap-10">
            <Backbtn />
            <FormMain />
            
        </div>
    );
};

export default page;
