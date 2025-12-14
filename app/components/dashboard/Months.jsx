import React, { useEffect, useState } from "react";

const Months = ({ thisMonth, index }) => {
    const [days, setdays] = useState();
    useEffect(() => {
        const days = async () => {
            const day = thisMonth(index - 1);

            setdays(day);
        };
        days();
    }, []);
    

    return (
        <div className="w-full h-2/5 border border-slate-700 mb-4 grid grid-cols-7 grid-rows-7">
            <div className="col-span-7 border-b border-slate-700 text-center">
                {days?.monthName}
            </div>
            <div className="border border-slate-700 flex items-center justify-center">
                MON
            </div>
            <div className="border border-slate-700 flex items-center justify-center">
                TUE
            </div>
            <div className="border border-slate-700 flex items-center justify-center">
                WED
            </div>
            <div className="border border-slate-700 flex items-center justify-center">
                THU
            </div>
            <div className="border border-slate-700 flex items-center justify-center">
                FRI
            </div>
            <div className="border border-slate-700 flex items-center justify-center">
                SAT
            </div>
            <div className="border border-slate-700 flex items-center justify-center">
                SUN
            </div>
            {days?.days.map((e, i) => {
                return (
                    <div
                        key={i}
                        className="border border-slate-700 flex items-center justify-center"
                    >
                        {e}
                    </div>
                );
            })}
        </div>
    );
};

export default Months;
