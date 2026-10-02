const mongoose = require("mongoose");
const Feature = require("./models/Feature");

const banners = [
  "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&h=500&fit=crop&q=80",
  "https://images.unsplash.com/photo-1506617420156-8e4536971650?w=1400&h=500&fit=crop&q=80",
  "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=1400&h=500&fit=crop&q=80",
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ecommerce");
  await Feature.deleteMany({});
  await Feature.insertMany(banners.map((image) => ({ image })));
  console.log(`Seeded ${banners.length} banners.`);
  await mongoose.disconnect();
}

run().catch((err) => { console.error(err); process.exit(1); });
