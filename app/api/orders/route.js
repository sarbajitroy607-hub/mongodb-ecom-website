import connectDB from "@/lib/db";
import Order from "@/models/order";

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();
    const { items, total, name, email, address, city, postalCode } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return new Response(JSON.stringify({ error: "Cart is empty" }), { status: 400 });
    }

    if (!name || !email || !address) {
      return new Response(JSON.stringify({ error: "Missing required customer details" }), { status: 400 });
    }

    const order = await Order.create({ items, total, name, email, address, city, postalCode });

    return new Response(JSON.stringify({ success: true, orderId: order._id }), { status: 201 });
  } catch (err) {
    console.error("Order creation failed:", err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
