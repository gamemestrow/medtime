"use client";
import { app } from "@/lib/config";
import { getAuth, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import React from "react";

const DashHeader = () => {
    const auth = getAuth(app);
    const router = useRouter();

    const handleSignOut = () => {
        signOut(auth)
            .then(() => {
                router.push("/welcome");
            })
            .catch((error) => {
                console.log(error);
            });
    };

    return (
        <div className="w-full h-1/12 flex items-center justify-between ">
            <div>MedTime</div>
            <div className="w-52 flex items-center justify-between">
                <div>View Profile</div>

                <button onClick={() => handleSignOut()}>Sign Out</button>
            </div>
        </div>
    );
};

export default DashHeader;
