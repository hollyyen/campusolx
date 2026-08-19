import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      required: true,
      enum: [
        "Books",
        "Electronics",
        "Furniture",
        "Clothing",
        "Cycles",
        "Stationery",
        "Sports",
        "Other",
      ],
    },
    condition: {
      type: String,
      enum: ["New", "Like New", "Good", "Fair", "Used"],
      default: "Good",
    },
    images: [{ type: String }],
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["available", "reserved", "sold"],
      default: "available",
    },
    location: { type: String, default: "" },
  },
  { timestamps: true }
);

// Full-text search index across title/description, weighted so title matches rank higher
itemSchema.index({ title: "text", description: "text" }, { weights: { title: 5, description: 1 } });
// Compound indexes to speed up filtering/sorting (category+status is the most common query)
itemSchema.index({ category: 1, status: 1 });
itemSchema.index({ price: 1 });
itemSchema.index({ createdAt: -1 });

export default mongoose.model("Item", itemSchema);
