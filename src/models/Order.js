import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  userId: String,
  items: [
    {
      productId: String,
      name: String,
      quantity: Number,
      selectedWeight: String,
      price: Number
    }
  ],
  totalAmount: Number,
  deliveryMethod: String, // delivery / pickup
  address: Object,
  paymentStatus: String, // pending, paid
  orderStatus: String, // processing, delivered
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
