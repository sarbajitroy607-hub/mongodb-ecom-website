import connectDB from "@/lib/db";
import Product from "@/models/product";

export async function GET() {
    try {
        await connectDB();

        await Product.deleteMany({});

        await Product.insertMany([

            // Your 40 product objects go here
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

        ]);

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