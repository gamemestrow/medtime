// import { db } from "@/lib/config";
// import { collection, getDocs, query, where } from "firebase/firestore";

// export async function GET() {
//     const getDate = async () => {
//         const q = query(
//             collection(db, "meditions"),
//             where("user", "==", "pink1887gamer@gmail.com")
//         );
//         const querySnapshot = await getDocs(q);
//         querySnapshot.forEach((doc) => {
//                 console.log(doc.data);
//             });
//         return new Response(JSON.stringify());
//     };
//     getDate();
// }
