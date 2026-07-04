import OpenAI from "openai";
import connectDB from "@/lib/db";
import Product from "@/models/product";
import { cosineSimilarity, createEmbedding } from "@/lib/embeddings";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request) {
    let query;

    try {
        const bodyText = await request.text();
        if (!bodyText) {
            query = "";
        } else {
            try {
                const body = JSON.parse(bodyText);
                query = body?.query;
            } catch {
                query = bodyText;
            }
        }a
    } catch (error) {
        return Response.json(
            { success: false, error: "Invalid request body." },
            { status: 400 }
        );
    }

    if (!query || typeof query !== "string" || !query.trim()) {
        return Response.json(
            { success: false, error: "Missing query field." },
            { status: 400 }
        );
    }

    query = query.trim();

    try {
        await connectDB();

        let keywords = query;

        if (process.env.OPENAI_API_KEY) {
            try {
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
                keywords = aiRes.choices[0].message.content.trim();
            } catch (aiError) {
                console.warn("OpenAI request failed, using fallback keywords:", aiError?.message || aiError);
            }
        }

        const queryEmbedding = createEmbedding(query);
        const vectorIndex = process.env.MONGO_VECTOR_INDEX || "vector_index";

        let products = [];

        try {
            products = await Product.collection.aggregate([
                {
                    $vectorSearch: {
                        index: vectorIndex,
                        path: "embedding",
                        queryVector: queryEmbedding,
                        numCandidates: 100,
                        limit: 8,
                    },
                },
                {
                    $project: {
                        _id: 1,
                        title: 1,
                        description: 1,
                        price: 1,
                        image: 1,
                        category: 1,
                        score: { $meta: "vectorSearchScore" },
                    },
                },
            ]).toArray();
        } catch (vectorError) {
            console.warn("MongoDB vector search failed, falling back to local embedding search:", vectorError?.message || vectorError);

            const fallbackProducts = await Product.find({
                embedding: { $exists: true, $ne: [] },
            }).lean();

            products = fallbackProducts
                .map((product) => ({
                    ...product,
                    score: cosineSimilarity(queryEmbedding, product.embedding || []),
                    embeddingPreview: (product.embedding || []).slice(0, 8),
                }))
                .filter((product) => product.score > 0)
                .sort((a, b) => b.score - a.score)
                .slice(0, 8);
        }

        const rankedProducts = products
            .map((product) => ({
                ...product,
                score: Number(product.score ?? 0),
            }))
            .sort((a, b) => b.score - a.score)
            .slice(0, 8);

        return Response.json({ success: true, products: rankedProducts, keywords });
    } catch (error) {
        console.error(error);
        const message = error?.error?.message || error?.message || "Unknown error.";
        return Response.json(
            { success: false, error: message },
            { status: error?.status || 500 }
        );
    }
}
    