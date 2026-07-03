import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    _id: String,
    title: String,
    price: Number,
    quantity: { type: Number, default: 1 },
    category: String,
    image: String,
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    items: { type: [orderItemSchema], required: true },
    total: { type: Number, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
    city: String,
    postalCode: String,
    status: { type: String, default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model("Order", orderSchema);
