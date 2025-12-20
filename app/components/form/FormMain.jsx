"use client";
import React, { useEffect, useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { app, db } from "@/lib/config";
import { getAuth } from "firebase/auth";
import { query, where, getDocs } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import axios from "axios";

const FormMain = () => {
    const [email, setemail] = useState("");

    const [medDetail, setmedDetail] = useState({
        name: "",
        email,
        startDate: "",
        endDate: "",
        times: "",
    });

    const auth = getAuth();
    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                console.log("User logged in:", user.email);
                setemail(user.email);
            } else {
                console.log("No user");
            }
        });
    }, []);

    const addMedicine = async () => {
        try {
            await axios
                .post("api/formSub", medDetail)
                .then(function (response) {
                    console.log(response);
                })
                .catch(function (error) {
                    console.log(error);
                });
        } catch (e) {
            console.error("Error adding document: ", e);
        }
    };

    const submitHandler = (e) => {
        e.preventDefault();
        addMedicine();
        setmedDetail({
            name: "",
            email,
            startDate: "",
            endDate: "",
            times: "",
        });
    };

    return (
        <form className="flex flex-col text-2xl rounded-2xl p-20 gap-4 border border-slate-700">
            <div className="">
                <input
                    type="text"
                    placeholder="Name of medicine"
                    value={medDetail.name}
                    onChange={(e) =>
                        setmedDetail({
                            ...medDetail,
                            name: e.target.value,
                        })
                    }
                />
            </div>
            <div>
                Start
                <input
                    type="date"
                    value={medDetail.startDate}
                    onChange={(e) =>
                        setmedDetail({
                            ...medDetail,
                            startDate: e.target.value,
                        },
                    console.log(e.target.value))
                    }
                />
            </div>
            <div>
                End
                <input
                    type="date"
                    value={medDetail.endDate}
                    onChange={(e) =>
                        setmedDetail({ ...medDetail, endDate: e.target.value })
                    }
                />
            </div>
            <div>
                Times
                <input
                    type="time"
                    onChange={(e) =>
                        setmedDetail({ ...medDetail, times: e.target.value })
                    }
                    value={medDetail.times}
                    name=""
                    id=""
                />
            </div>

            <button onClick={submitHandler}>Submit</button>
        </form>
    );
};

export default FormMain;
