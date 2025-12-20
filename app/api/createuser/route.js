import { connectDB } from "@/lib/db";
import userModel from "@/lib/models/userModel";

export async function POST(req) {
    await connectDB();

    const { email } = await req.json();
    console.log(req.json()); // ✅ correct way
    const userDoc = await new userModel({
        email,
    });

    await userDoc.save();

    console.log(userDoc);

    return new Response(JSON.stringify({ message: "schema created" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    });
}
