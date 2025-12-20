import { connectDB } from "@/lib/db";
import medicine from "@/lib/models/medicine";
import userModel from "@/lib/models/userModel";

export async function POST(req) {
    await connectDB();

    const { name, email, startDate, endDate, times } = await req.json();
    const medicineDoc = await new medicine({
        email,
        name,
        startDate,
        endDate,
        times,
    });

    const doc = await userModel.findOneAndUpdate({ email },{ medicines: medicineDoc._id });
    await doc.save();

    await medicineDoc.save();

    return new Response(JSON.stringify({ message: "schema created" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    });
}