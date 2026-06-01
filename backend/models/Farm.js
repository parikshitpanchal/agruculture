import mongoose from "mongoose";

const farmSchema = new mongoose.Schema(
  {
    farmer_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Farmer",
      required: true,
    },

    farm_name: {
      type: String,
      required: true,
    },

    total_area: {
      type: Number,
      required: true,
    },

    area_unit: {
      type: String,
      enum: ["hectare", "acre", "vigha"],
      required: true,
    },

    soil_type: {
      type: String,
      required: true,
    },

    water_source: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Farm", farmSchema);