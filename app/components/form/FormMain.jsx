"use client";
import React, { useEffect, useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { app, db } from "@/lib/config";
import { getAuth } from "firebase/auth";
import { query, where, getDocs } from "firebase/firestore";

const FormMain = () => {
    const auth = getAuth(app);

    const [medDetail, setmedDetail] = useState({
        user: auth.currentUser.uid,
        startDate: "",
        endDate: "",
        times: "",
    });

    const addMedicine = async () => {
        try {
            const docRef = await addDoc(collection(db, "meditions"), medDetail);
            const q = query(
                collection(db, "users"),
                where("email", "==", auth.currentUser.email)
            );
            console.log("object")
            const querySnapshot = await getDocs(q);
            querySnapshot.forEach((doc) => {
                console.log(doc.id, " => ", doc.data());
            });

            console.log("Document written with ID: ", docRef.id);
        } catch (e) {
            console.error("Error adding document: ", e);
        }
    };

    const submitHandler = (e) => {
        e.preventDefault();
        addMedicine();
        console.log(medDetail);
    };

    return (
        <form className="flex flex-col text-2xl rounded-2xl p-20 gap-4 border border-slate-700">
            <div className=""></div>
            <div>
                Start
                <input
                    type="date"
                    value={medDetail.startDate}
                    onChange={(e) =>
                        setmedDetail({
                            ...medDetail,
                            startDate: e.target.value,
                        })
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
