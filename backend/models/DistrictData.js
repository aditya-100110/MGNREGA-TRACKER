import mongoose from "mongoose";

const DistrictDataSchema = new mongoose.Schema(
  {
    state: { type: String, required: true },
    district: { type: String, required: true },
    month: String,
    year: String,
    householdsWorked: Number,
    totalWages: Number,
    totalPersondays: Number,
    fetchedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("DistrictData", DistrictDataSchema);
