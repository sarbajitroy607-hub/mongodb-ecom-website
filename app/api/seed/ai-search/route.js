import OpenAI from "openai";
import connectDB from "@/lib/db";
import Product from "@/models/product";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request) {
    let query;

    try {
        const body = await request.json();
        query = body.query;
    } catch (error) {
        return Response.json(
            { success: false, error: "Invalid JSON body." },
            { status: 400 }
        );
    }

    if (!query) {
        return Response.json(
            { success: false, error: "Missing query field." },
            { status: 400 }
        );
    }

    try {
        await connectDB();

        const aiRes = await client.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: "You are a helpful assistant that generates product data for an e-commerce website.",
            },
            {
              role: "user",
              content: "Generate a list of products related to " + query,
            },
          ],
        });

        console.log("AI search results:", aiRes);
        const keywords = aiRes.choices[0].message.content.trim();

        const products = await Product.find({
            title: { $regex: query, $options: "i" },
        });

        return Response.json({ success: true, products, keywords });
    } catch (error) {
        console.error(error);
        const message = error?.error?.message || error?.message || "Unknown error.";
        return Response.json(
            { success: false, error: message },
            { status: error?.status || 500 }
        );
    }
}
    