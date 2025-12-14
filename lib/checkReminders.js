import cron from "node-cron";
import { db } from "@/lib/config";
import { doc, getDoc } from "firebase/firestore";

// import { adminDB, adminMsg } from "./firebaseAdmin";

// export async function checkReminders() {
//   const now = new Date();
//   const currentTime = now.toLocaleTimeString("en-US", {
//     hour12: false,
//     hour: "2-digit",
//     minute: "2-digit",
//   });

//   console.log("🔍 Checking reminders at:", currentTime);

//   const snapshot = await adminDB
//     .collection("reminders")
//     .where("time", "==", currentTime)
//     .get();

//   snapshot.forEach(async (doc) => {
//     const reminder = doc.data();

//     await adminMsg.send({
//       token: reminder.token,
//       notification: {
//         title: "Medicine Reminder",
//         body: reminder.message,
//       },
//     });

//     console.log("📩 Sent notification to:", reminder.token);
//   });
// }

export const checkReminders = () => {
    const getDate = async () => {
        const docRef = doc(db, "meditions", "KFM5fZNFPV8ajgI1rbnK");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            console.log("\n\n\n\n"+docSnap.data().times);
            return docSnap.data().times;
        } else {
            // docSnap.data() will be undefined in this case
            console.log("No such document!");
        }
    };
    getDate();
};