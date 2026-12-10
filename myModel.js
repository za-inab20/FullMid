import mongoose from "mongoose";

const rentSchema = new mongoose.Schema(
    {
        rentId: { type: Number },
        ownerName: { type: String },
        propertyType: { type: String },
        rentAmount: { type: Number },
        city: { type: String },
        locLat: { type: Number },
        locLng: { type: Number }
    }
)

const rentModel = new mongoose.model("rent", rentSchema, "rent")

export default rentModel