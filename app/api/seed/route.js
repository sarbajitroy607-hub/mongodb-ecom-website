import connectDB from "@/lib/db";
import Product from "@/models/product";
import { createEmbedding } from "@/lib/embeddings";

async function generateVectorEmbedding(text) {
    const embedding = createEmbedding(text);
    console.log(`✓ Generated local embedding (${embedding.length} dimensions)`);
    console.log(`   Preview: ${embedding.slice(0, 8).join(", ")}`);
    return embedding;
}

export async function GET() {
    try {
        await connectDB();
        await Product.deleteMany({});

        const products = [
             {
    title: "Blue Sneakers",
    description: "Comfortable blue sneakers for everyday wear",
    price: 79.99,
    image: "https://picsum.photos/500/300?random=1",
    category: "Shoes"
  },
  {
    title: "Red Dress",
    description: "Elegant red dress for special occasions",
    price: 149.99,
    image: "https://picsum.photos/500/300?random=2",
    category: "Clothing"
  },
  {
    title: "Wireless Headphones",
    description: "Noise-cancelling wireless headphones",
    price: 199.99,
    image: "https://picsum.photos/500/300?random=3",
    category: "Electronics"
  },
  {
    title: "Gaming Mouse",
    description: "RGB gaming mouse with adjustable DPI",
    price: 49.99,
    image: "https://picsum.photos/500/300?random=4",
    category: "Electronics"
  },
  {
    title: "Mechanical Keyboard",
    description: "Mechanical keyboard with blue switches",
    price: 89.99,
    image: "https://picsum.photos/500/300?random=5",
    category: "Electronics"
  },
  {
    title: "Smart Watch",
    description: "Fitness tracking smartwatch",
    price: 179.99,
    image: "https://picsum.photos/500/300?random=6",
    category: "Electronics"
  },
  {
    title: "Leather Wallet",
    description: "Premium leather wallet",
    price: 39.99,
    image: "https://picsum.photos/500/300?random=7",
    category: "Accessories"
  },
  {
    title: "Sports Backpack",
    description: "Durable backpack for travel and gym",
    price: 59.99,
    image: "https://picsum.photos/500/300?random=8",
    category: "Bags"
  },
  {
    title: "White T-Shirt",
    description: "Soft cotton white t-shirt",
    price: 24.99,
    image: "https://picsum.photos/500/300?random=9",
    category: "Clothing"
  },
  {
    title: "Black Hoodie",
    description: "Warm fleece hoodie",
    price: 54.99,
    image: "https://picsum.photos/500/300?random=10",
    category: "Clothing"
  },
  {
    title: "Running Shoes",
    description: "Lightweight running shoes",
    price: 99.99,
    image: "https://picsum.photos/500/300?random=11",
    category: "Shoes"
  },
  {
    title: "Formal Shoes",
    description: "Classic leather formal shoes",
    price: 129.99,
    image: "https://picsum.photos/500/300?random=12",
    category: "Shoes"
  },
  {
    title: "Bluetooth Speaker",
    description: "Portable Bluetooth speaker",
    price: 69.99,
    image: "https://picsum.photos/500/300?random=13",
    category: "Electronics"
  },
  {
    title: "Laptop Stand",
    description: "Adjustable aluminum laptop stand",
    price: 34.99,
    image: "https://picsum.photos/500/300?random=14",
    category: "Accessories"
  },
  {
    title: "USB-C Hub",
    description: "7-in-1 USB-C hub",
    price: 44.99,
    image: "https://picsum.photos/500/300?random=15",
    category: "Electronics"
  },
  {
    title: "Wireless Charger",
    description: "Fast wireless charging pad",
    price: 29.99,
    image: "https://picsum.photos/500/300?random=16",
    category: "Electronics"
  },
  {
    title: "Travel Mug",
    description: "Insulated stainless steel mug",
    price: 22.99,
    image: "https://picsum.photos/500/300?random=17",
    category: "Home"
  },
  {
    title: "Coffee Maker",
    description: "Automatic coffee maker",
    price: 89.99,
    image: "https://picsum.photos/500/300?random=18",
    category: "Home Appliances"
  },
  {
    title: "Desk Lamp",
    description: "LED desk lamp with touch control",
    price: 35.99,
    image: "https://picsum.photos/500/300?random=19",
    category: "Home"
  },
  {
    title: "Office Chair",
    description: "Ergonomic office chair",
    price: 249.99,
    image: "https://picsum.photos/500/300?random=20",
    category: "Furniture"
  },
  {
    title: "Wooden Desk",
    description: "Modern wooden computer desk",
    price: 299.99,
    image: "https://picsum.photos/500/300?random=21",
    category: "Furniture"
  },
  {
    title: "Yoga Mat",
    description: "Non-slip yoga mat",
    price: 27.99,
    image: "https://picsum.photos/500/300?random=22",
    category: "Fitness"
  },
  {
    title: "Dumbbell Set",
    description: "Adjustable dumbbell set",
    price: 119.99,
    image: "https://picsum.photos/500/300?random=23",
    category: "Fitness"
  },
  {
    title: "Football",
    description: "Professional training football",
    price: 29.99,
    image: "https://picsum.photos/500/300?random=24",
    category: "Sports"
  },
  {
    title: "Cricket Bat",
    description: "Premium English willow bat",
    price: 149.99,
    image: "https://picsum.photos/500/300?random=25",
    category: "Sports"
  },
  {
    title: "Tennis Racket",
    description: "Lightweight tennis racket",
    price: 109.99,
    image: "https://picsum.photos/500/300?random=26",
    category: "Sports"
  },
  {
    title: "Sunglasses",
    description: "UV protected sunglasses",
    price: 49.99,
    image: "https://picsum.photos/500/300?random=27",
    category: "Accessories"
  },
  {
    title: "Digital Camera",
    description: "24MP digital camera",
    price: 549.99,
    image: "https://picsum.photos/500/300?random=28",
    category: "Electronics"
  },
  {
    title: "Tripod Stand",
    description: "Professional camera tripod",
    price: 79.99,
    image: "https://picsum.photos/500/300?random=29",
    category: "Photography"
  },
  {
    title: "Power Bank",
    description: "20000mAh fast charging power bank",
    price: 39.99,
    image: "https://picsum.photos/500/300?random=30",
    category: "Electronics"
  },
  {
    title: "Monitor 24 Inch",
    description: "Full HD IPS monitor",
    price: 189.99,
    image: "https://picsum.photos/500/300?random=31",
    category: "Electronics"
  },
  {
    title: "Gaming Chair",
    description: "Comfortable gaming chair",
    price: 279.99,
    image: "https://picsum.photos/500/300?random=32",
    category: "Furniture"
  },
  {
    title: "Cookware Set",
    description: "10-piece non-stick cookware set",
    price: 139.99,
    image: "https://picsum.photos/500/300?random=33",
    category: "Kitchen"
  },
  {
    title: "Air Fryer",
    description: "Healthy oil-free air fryer",
    price: 159.99,
    image: "https://picsum.photos/500/300?random=34",
    category: "Home Appliances"
  },
  {
    title: "Vacuum Cleaner",
    description: "Powerful vacuum cleaner",
    price: 199.99,
    image: "https://picsum.photos/500/300?random=35",
    category: "Home Appliances"
  },
  {
    title: "Winter Jacket",
    description: "Water-resistant winter jacket",
    price: 169.99,
    image: "https://picsum.photos/500/300?random=36",
    category: "Clothing"
  },
  {
    title: "Jeans",
    description: "Slim fit blue jeans",
    price: 59.99,
    image: "https://picsum.photos/500/300?random=37",
    category: "Clothing"
  },
  {
    title: "Cap",
    description: "Adjustable baseball cap",
    price: 19.99,
    image: "https://picsum.photos/500/300?random=38",
    category: "Accessories"
  },
  {
    title: "Smartphone",
    description: "Latest Android smartphone",
    price: 699.99,
    image: "https://picsum.photos/500/300?random=39",
    category: "Electronics"
  },
  {
    title: "Tablet",
    description: "10-inch Android tablet",
    price: 349.99,
    image: "https://picsum.photos/500/300?random=40",
    category: "Electronics"
  },

  {
    title: "Nike Air Zoom Pegasus 40 Premium Running Shoes for Men",
    description: "Experience maximum comfort with Nike Air Zoom Pegasus 40 running shoes featuring breathable mesh, lightweight cushioning, durable rubber outsole, premium comfort, sports shoes, running shoes, gym shoes, fitness footwear, stylish sneakers.",
    price: 129.99,
    image: "https://picsum.photos/500/300?random=41",
    category: "Shoes"
},
{
    title: "Adidas Ultraboost Performance Sports Running Sneakers",
    description: "Premium Adidas Ultraboost shoes with responsive cushioning, breathable knit upper, lightweight design, athletic footwear, running sneakers, sports shoes, gym shoes, comfortable everyday shoes.",
    price: 149.99,
    image: "https://picsum.photos/500/300?random=42",
    category: "Shoes"
},
{
    title: "Apple AirPods Pro Wireless Bluetooth Noise Cancelling Earbuds",
    description: "High-quality wireless earbuds with active noise cancellation, premium sound quality, Bluetooth connectivity, long battery life, Apple compatible, music earbuds, gaming earbuds.",
    price: 249.99,
    image: "https://picsum.photos/500/300?random=43",
    category: "Electronics"
},
{
    title: "Samsung Galaxy Smart Watch Fitness Tracker with AMOLED Display",
    description: "Advanced smartwatch featuring AMOLED display, heart rate monitoring, fitness tracking, sleep monitoring, Bluetooth connectivity, waterproof design, premium wearable technology.",
    price: 279.99,
    image: "https://picsum.photos/500/300?random=44",
    category: "Electronics"
},
{
    title: "Men's Premium Cotton Casual Slim Fit T-Shirt Navy Blue",
    description: "Soft premium cotton t-shirt with breathable fabric, slim fit design, casual wear, everyday fashion, men's clothing, stylish outfit, comfortable summer wear.",
    price: 29.99,
    image: "https://picsum.photos/500/300?random=45",
    category: "Clothing"
},
{
    title: "Women's Elegant Floral Maxi Dress for Party and Wedding",
    description: "Beautiful floral maxi dress designed for parties, weddings, casual outings and special occasions featuring premium fabric, elegant design, fashionable women's clothing.",
    price: 89.99,
    image: "https://picsum.photos/500/300?random=46",
    category: "Clothing"
},
{
    title: "Lenovo IdeaPad Laptop Backpack with USB Charging Port",
    description: "Durable waterproof laptop backpack with USB charging port, multiple compartments, travel backpack, college bag, office backpack, anti-theft design and premium storage.",
    price: 54.99,
    image: "https://picsum.photos/500/300?random=47",
    category: "Bags"
},
{
    title: "Premium Genuine Leather Wallet with RFID Protection",
    description: "Luxury genuine leather wallet featuring RFID blocking technology, multiple card slots, cash compartment, premium stitching, men's accessories and stylish everyday wallet.",
    price: 39.99,
    image: "https://picsum.photos/500/300?random=48",
    category: "Accessories"
},
{
    title: "Sony Wireless Bluetooth Over Ear Gaming Headphones",
    description: "Premium Sony wireless headphones with immersive surround sound, deep bass, noise isolation, Bluetooth connectivity, gaming headset, music headphones and long battery life.",
    price: 199.99,
    image: "https://picsum.photos/500/300?random=49",
    category: "Electronics"
},
{
    title: "Dell 24 Inch Full HD IPS LED Computer Monitor",
    description: "High-resolution Dell monitor featuring Full HD display, IPS panel, ultra-thin bezel, HDMI connectivity, office monitor, gaming monitor, productivity display and vivid colors.",
    price: 189.99,
    image: "https://picsum.photos/500/300?random=50",
    category: "Electronics"
},


{
    title: "Apple iPad Air 11 Inch WiFi Tablet with Liquid Retina Display",
    description: "Powerful Apple iPad Air featuring an 11-inch Liquid Retina display, fast processor, long battery life, lightweight design, perfect for students, professionals, entertainment, online classes, drawing and gaming.",
    price: 599.99,
    image: "https://picsum.photos/500/300?random=51",
    category: "Electronics"
},
{
    title: "HP Pavilion 15.6 Inch Full HD Laptop for Students and Professionals",
    description: "Premium HP Pavilion laptop with Intel processor, Full HD display, SSD storage, fast performance, lightweight design, ideal for programming, office work, online learning, business and entertainment.",
    price: 749.99,
    image: "https://picsum.photos/500/300?random=52",
    category: "Electronics"
},
{
    title: "Canon EOS Mirrorless Digital Camera with 4K Video Recording",
    description: "Professional Canon mirrorless camera featuring 4K video recording, high-resolution image sensor, fast autofocus, excellent low-light performance, perfect for photography, travel, YouTube and content creation.",
    price: 999.99,
    image: "https://picsum.photos/500/300?random=53",
    category: "Photography"
},
{
    title: "Premium Stainless Steel Water Bottle Vacuum Insulated Flask",
    description: "Double-wall vacuum insulated stainless steel water bottle that keeps drinks cold for 24 hours and hot for 12 hours, leak-proof design, travel bottle, gym bottle and office use.",
    price: 34.99,
    image: "https://picsum.photos/500/300?random=54",
    category: "Home"
},
{
    title: "Ergonomic Adjustable Office Chair with Lumbar Back Support",
    description: "Comfortable ergonomic office chair with adjustable height, lumbar support, breathable mesh back, smooth rolling wheels, perfect for office work, gaming, study and long working hours.",
    price: 229.99,
    image: "https://picsum.photos/500/300?random=55",
    category: "Furniture"
},
{
    title: "Modern Wooden Computer Study Table with Storage Shelves",
    description: "Elegant wooden study table with spacious desktop, multiple storage shelves, durable construction, suitable for home office, students, programmers, gaming setup and professional workspace.",
    price: 279.99,
    image: "https://picsum.photos/500/300?random=56",
    category: "Furniture"
},
{
    title: "Puma Men's Lightweight Running Shoes for Sports and Gym Training",
    description: "Stylish Puma running shoes featuring breathable mesh fabric, anti-slip rubber sole, lightweight construction, superior cushioning, ideal for running, walking, gym workouts and daily wear.",
    price: 99.99,
    image: "https://picsum.photos/500/300?random=57",
    category: "Shoes"
},
{
    title: "Women's Comfortable White Casual Sneakers for Daily Walking",
    description: "Fashionable women's casual sneakers with cushioned insole, breathable material, durable outsole, stylish everyday footwear suitable for college, office, travel, shopping and outdoor activities.",
    price: 79.99,
    image: "https://picsum.photos/500/300?random=58",
    category: "Shoes"
},
{
    title: "Premium Men's Slim Fit Denim Jeans Stretchable Blue Cotton",
    description: "High-quality stretchable denim jeans featuring modern slim fit, soft cotton fabric, durable stitching, casual fashion, comfortable everyday wear, perfect for college, office and weekend outings.",
    price: 64.99,
    image: "https://picsum.photos/500/300?random=59",
    category: "Clothing"
},
{
    title: "Women's Winter Hooded Jacket Waterproof Windproof Full Sleeve Coat",
    description: "Premium winter jacket with insulated lining, waterproof fabric, windproof protection, detachable hood, zippered pockets, stylish design for cold weather, travel and outdoor adventures.",
    price: 179.99,
    image: "https://picsum.photos/500/300?random=60",
    category: "Clothing"
},
{
  title: "PlayStation 5",
  description: "The PlayStation 5 delivers next-generation gaming with an ultra-fast custom SSD, ray tracing, 4K gaming support, and the immersive DualSense wireless controller. Perfect for players seeking high performance and exclusive titles.",
  price: 499.99,
  image: "https://picsum.photos/500/300?random=61",
  category: "Gaming Console"
},
{
  title: "PlayStation 5 Pro",
  description: "The PlayStation 5 Pro is an upgraded version of the PS5 featuring enhanced GPU performance, improved ray tracing, AI-powered upscaling, and smoother 4K gameplay for demanding gamers.",
  price: 699.99,
  image: "https://picsum.photos/500/300?random=62",
  category: "Gaming Console"
},
{
  title: "PlayStation 6",
  description: "The PlayStation 6 is Sony's next-generation gaming console, offering cutting-edge graphics, lightning-fast load times, advanced AI features, and support for immersive 8K gaming experiences.",
  price: 799.99,
  image: "https://picsum.photos/500/300?random=63",
  category: "Gaming Console"
},
{
  title: "PlayStation 4",
  description: "The PlayStation 4 is a popular gaming console featuring a vast game library, Full HD gaming, online multiplayer, and multimedia entertainment at an affordable price.",
  price: 299.99,
  image: "https://picsum.photos/500/300?random=64",
  category: "Gaming Console"
},
{
  title: "PlayStation 3",
  description: "The PlayStation 3 is a classic gaming console known for its Blu-ray support, online gaming, multimedia capabilities, and an extensive collection of iconic games.",
  price: 199.99,
  image: "https://picsum.photos/500/300?random=65",
  category: "Gaming Console"
},

{
  title: "DJI Air 3S Drone",
  description: "The DJI Air 3S is a premium camera drone featuring dual cameras, intelligent obstacle avoidance, 4K HDR video recording, extended flight time, and advanced tracking modes for professional aerial photography and videography.",
  price: 1099.99,
  image: "https://picsum.photos/500/300?random=66",
  category: "Drone"
},

{
  title: "Samsung Odyssey OLED G9 Monitor",
  description: "The Samsung Odyssey OLED G9 is an ultra-wide curved gaming monitor offering a stunning OLED display, ultra-fast refresh rate, HDR support, and immersive visuals for gaming and professional multitasking.",
  price: 1499.99,
  image: "https://picsum.photos/500/300?random=67",
  category: "Monitor"
},

{
  title: "Apple MacBook Pro 16-inch",
  description: "The Apple MacBook Pro 16-inch delivers exceptional performance with Apple's powerful silicon chip, Liquid Retina XDR display, long-lasting battery life, and advanced thermal design for creative professionals.",
  price: 2499.99,
  image: "https://picsum.photos/500/300?random=68",
  category: "Laptop"
},

{
  title: "Canon EOS R6 Mark II",
  description: "The Canon EOS R6 Mark II is a full-frame mirrorless camera designed for photographers and filmmakers, featuring high-speed continuous shooting, 4K video recording, advanced autofocus, and excellent low-light performance.",
  price: 1999.99,
  image: "https://picsum.photos/500/300?random=69",
  category: "Camera"
},

{
  title: "Bose QuietComfort Ultra Headphones",
  description: "The Bose QuietComfort Ultra Headphones provide industry-leading noise cancellation, immersive spatial audio, premium comfort, and crystal-clear voice calls for music lovers and frequent travelers.",
  price: 429.99,
  image: "https://picsum.photos/500/300?random=70",
  category: "Audio"
},

{
  title: "Garmin Fenix 8 Smartwatch",
  description: "The Garmin Fenix 8 is a rugged multisport smartwatch featuring GPS navigation, health monitoring, long battery life, offline maps, and advanced fitness tracking for outdoor enthusiasts.",
  price: 999.99,
  image: "https://picsum.photos/500/300?random=71",
  category: "Wearable"
},

{
  title: "Dyson V15 Detect Cordless Vacuum",
  description: "The Dyson V15 Detect is a powerful cordless vacuum cleaner equipped with laser dust detection, intelligent suction adjustment, advanced HEPA filtration, and up to 60 minutes of runtime.",
  price: 749.99,
  image: "https://picsum.photos/500/300?random=72",
  category: "Home Appliance"
},

{
  title: "Ninja Foodi Dual Zone Air Fryer",
  description: "The Ninja Foodi Dual Zone Air Fryer allows you to cook two different meals simultaneously with independent temperature controls, rapid air circulation, and multiple cooking functions.",
  price: 229.99,
  image: "https://picsum.photos/500/300?random=73",
  category: "Kitchen Appliance"
},

{
  title: "Secretlab TITAN Evo Gaming Chair",
  description: "The Secretlab TITAN Evo Gaming Chair combines premium materials, adjustable lumbar support, magnetic memory foam head pillow, and ergonomic comfort for extended gaming and work sessions.",
  price: 549.99,
  image: "https://picsum.photos/500/300?random=74",
  category: "Gaming Furniture"
},

{
  title: "GoPro HERO13 Black",
  description: "The GoPro HERO13 Black is a rugged action camera capable of recording ultra-high-definition video, advanced image stabilization, waterproof performance, and versatile mounting for every adventure.",
  price: 499.99,
  image: "https://picsum.photos/500/300?random=75",
  category: "Action Camera"
},
{
  title: "Classic Men's Slim Fit Denim Jacket",
  description: "A stylish slim fit denim jacket crafted from premium cotton fabric with durable stitching, button-front closure, and multiple pockets. Perfect for casual outings, travel, and everyday wear throughout the year.",
  price: 69.99,
  image: "https://picsum.photos/500/300?random=76",
  category: "Clothing"
},

{
  title: "Women's Floral Summer Maxi Dress",
  description: "An elegant floral maxi dress made from lightweight breathable fabric featuring a flowing silhouette, adjustable shoulder straps, and a comfortable fit that's perfect for vacations, parties, and summer events.",
  price: 54.99,
  image: "https://picsum.photos/500/300?random=77",
  category: "Clothing"
},

{
  title: "Premium Cotton Oversized Graphic T-Shirt",
  description: "This oversized graphic t-shirt is made from 100% premium cotton for superior comfort. It features a modern relaxed fit, vibrant printed artwork, and reinforced stitching for long-lasting everyday wear.",
  price: 29.99,
  image: "https://picsum.photos/500/300?random=78",
  category: "Clothing"
},

{
  title: "Men's Stretch Slim Fit Chino Pants",
  description: "Comfortable slim fit chino pants designed with stretch cotton fabric, wrinkle-resistant material, and a modern tapered cut suitable for office wear, casual outings, and formal occasions.",
  price: 49.99,
  image: "https://picsum.photos/500/300?random=79",
  category: "Clothing"
},

{
  title: "Women's Oversized Knit Cardigan Sweater",
  description: "A cozy oversized cardigan featuring a soft knitted texture, open front design, ribbed cuffs, and spacious pockets. Ideal for layering during chilly weather while maintaining a fashionable appearance.",
  price: 64.99,
  image: "https://picsum.photos/500/300?random=80",
  category: "Clothing"
},

{
  title: "Men's Waterproof Hooded Winter Parka",
  description: "Designed for cold weather, this insulated winter parka features a waterproof outer shell, adjustable hood, fleece-lined interior, multiple storage pockets, and windproof construction for maximum warmth.",
  price: 149.99,
  image: "https://picsum.photos/500/300?random=81",
  category: "Clothing"
},

{
  title: "Women's High Waist Straight Leg Jeans",
  description: "Fashionable high-waist jeans crafted from premium stretch denim with a straight leg fit, durable construction, and timeless style that pairs effortlessly with casual and formal outfits.",
  price: 59.99,
  image: "https://picsum.photos/500/300?random=82",
  category: "Clothing"
},

{
  title: "Luxury Cashmere Blend Crew Neck Sweater",
  description: "A premium cashmere blend sweater offering exceptional softness, warmth, and breathability. Designed with a classic crew neck and ribbed detailing for a sophisticated everyday look.",
  price: 89.99,
  image: "https://picsum.photos/500/300?random=83",
  category: "Clothing"
},

{
  title: "Men's Athletic Performance Training Shorts",
  description: "Lightweight performance shorts featuring moisture-wicking fabric, breathable mesh panels, elastic waistband, and zippered pockets for comfort during workouts, running, and sports activities.",
  price: 34.99,
  image: "https://picsum.photos/500/300?random=84",
  category: "Clothing"
},

{
  title: "Women's Quilted Lightweight Puffer Jacket",
  description: "A stylish lightweight puffer jacket with premium insulation, water-resistant fabric, full-zip closure, and compact packable design for travel, outdoor adventures, and everyday winter wear.",
  price: 99.99,
  image: "https://picsum.photos/500/300?random=85",
  category: "Clothing"
}


        ];

        console.log(`\n🚀 Starting database seed with ${products.length} products...\n`);
        const productsWithEmbeddings = [];

        for (let i = 0; i < products.length; i += 1) {
            const product = products[i];
            console.log(`[${i + 1}/${products.length}] Processing: ${product.title}`);

            const embedding = await generateVectorEmbedding(
                `${product.title} ${product.description} ${product.category}`
            );

            productsWithEmbeddings.push(
                embedding ? { ...product, embedding } : product
            );

            if (i < products.length - 1) {
                await new Promise((resolve) => setTimeout(resolve, 300));
            }
        }

        console.log(`\n✓ Embedding complete. Inserting ${productsWithEmbeddings.length} products into database...\n`);
        await Product.insertMany(productsWithEmbeddings);

        return Response.json({
            success: true,
            message: "Database seeded successfully"
        });
    } catch (error) {
        return Response.json(
            {
                success: false,
                message: "Database seeding failed",
                error: error.message
            },
            {
                status: 500
            }
        );
    }
}
