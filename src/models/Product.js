import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  category: String, // biltong, meat, wors
  images: [String],
  weightOptions: [
    {
      label: String, // "500g", "1kg"
      price: Number
    }
  ],
  stock: Number,
  isAvailable: Boolean,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
