"use client";
import React, { use, useEffect, useState } from "react";
import Year from "./Year";
import Months from "./Months";
import DateandTime from "./DateandTime";

const DateGrids = () => {

    const [stEndDate, setstEndDate] = useState({ startDate: "", endDate: "" });

    useEffect(() => {
        const getDate = async () => {
                    
                    const docSnap = await getDoc(docRef);

                    if (docSnap.exists()) {
                        const data = docSnap.data();
                        setstEndDate({
                            startDate: data.startDate,
                            endDate: data.endDate,
                        });
                    } else {
                        // docSnap.data() will be undefined in this case
                        console.log("No such document!");
                    }
                    const data = await axios
                        .get("/api/getdocs")
                        .then(function (response) {
                            console.log(response);
                        })
                        .catch(function (error) {
                            console.log(error);
                        });
                    console.log(data);

        };
        getDate();
    }, []);

    useEffect(() => {
        fetch("/api/reminders")
            .then((res) => res.json())
            .then((data) => console.log(data));
    }, []);

    const monthdays = (e) => {
        const firstDay = e.getDay();
        const monthName = e.toLocaleString("default", { month: "long" });
        const thisyear = e.getYear();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const emptydays = Array(firstDay).fill(null);
        const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
        return { days: [...emptydays, ...days], monthName: monthName };
    };

    const thisMonth = (e) => {
        const today = new Date(`${stEndDate.startDate}`);
        const year = today.getFullYear();
        const month = today.getMonth();
        console.log(year, month, today, stEndDate.startDate);
        const day = monthdays(new Date(year, month + e, 1));
        return day;
    };

    const doseMonth = [1, 2, 3, 4, 5];

    return (
        <div className="w-full h-full bg-slate-900 grid grid-flow-col grid-rows-7 grid-cols-8 gap-4 p-10">
            <div className="row-span-1 col-span-2 ...">
                <Year />
            </div>
            <div className="row-span-6 col-span-2 overflow-y-scroll  ...">
                {doseMonth.map((e, i) => {
                    return (
                        <Months
                            thisMonth={thisMonth}
                            key={e}
                            index={e}
                        />
                    );
                })}
            </div>
            <div className="row-span-7 col-span-6">
                <DateandTime />
            </div>
        </div>
    );
};

export default DateGrids;
