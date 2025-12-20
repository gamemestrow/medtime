import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        index: true,
    },
    medicines: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default:[],
    }],
});

export default mongoose.models.User || mongoose.model("User", UserSchema);
