import React from "react";

const DateandTime = () => {
    const day = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
    ];
    const e= 8;
    const f=6;
    return (
        <div className={`w-full h-full border border-slate-700 grid grid-cols-${e} grid-rows-7`}>
          <div className="bg-red-200 row-span-1 col-span-1"></div>
                <div className="bg-amber-600 col-span-7"></div>
                <div className="bg-amber-500 row-span-6"></div>
            <div className={`w-full h-full border border-slate-700 row-span-7 col-span-${e-1} grid grid-cols-${e-1} grid-rows-6`}>
                <div className="bg-red-200 "></div>
                <div className="bg-amber-600 "></div>
                <div className="bg-amber-500 "></div>
            </div>
        </div>
    );
};

export default DateandTime;
