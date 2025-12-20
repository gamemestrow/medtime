"use client";
import React from "react";
import {
    getAuth,
    signInWithPopup,
    GoogleAuthProvider,
    onAuthStateChanged,
} from "firebase/auth";
import { app, db } from "../../../lib/config.js";
import { useRouter } from "next/navigation";
import { addDoc, collection } from "firebase/firestore";
import axios from "axios";

const provider = new GoogleAuthProvider();
const auth = getAuth(app);

const Btn = () => {
    const router = useRouter();

    const handleSignIn = () => {
        signInWithPopup(auth, provider)
            .then((result) => {
                const credential =
                    GoogleAuthProvider.credentialFromResult(result);
                const user = result.user;
                console.log(user.email);

                const createuser = async () => {
                    try {
                        await axios
                            .post("api/createuser", { email:user.email })
                            .then(function (response) {
                                console.log(response);
                            })
                            .catch(function (error) {
                                console.log(error);
                            });
                        console.log("Document written with ID: ", docRef.id);
                    } catch (e) {
                        console.error("Error adding document: ", e);
                    }
                };
                createuser();

                router.push("/"); // ✅ correct redirect
            })
            .catch((error) => {
                const email = error.customData?.email;
                console.log(error);
            });
    };

    onAuthStateChanged(auth, (user) => {
        if (user) {
            router.push("/"); // ✅ correct redirect
        } else {
            console.log("No user / token expired");
        }
    });

    return (
        <>
            <button onClick={() => handleSignIn()}>Sign In</button>
        </>
    );
};

export default Btn;
