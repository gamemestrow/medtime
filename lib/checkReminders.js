import { db } from "@/lib/config";

import { collection, query, where, getDocs } from "firebase/firestore";
import medicine from "./models/medicine";

export const checkReminders = () => {
    const getDate = async () => {
        const users = medicine.find({time})
        const querySnapshot = await getDocs(q);
    };
    getDate();
};
