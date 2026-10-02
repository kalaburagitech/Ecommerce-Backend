// One-off seed script: populates the Product collection with demo grocery items.
// Run with: node seed-products.js  (reads MONGODB_URI, falls back to local mongo)
const mongoose = require("mongoose");
const Product = require("./models/Product");

const img = (id) => `https://images.unsplash.com/${id}?w=600&q=80`;

const products = [
  { title: "Fresh Red Apples (1kg)", description: "Crisp and juicy red apples, hand-picked from local orchards.", category: "fruits", brand: "localfarm", price: 180, salePrice: 150, totalStock: 45, image: img("photo-1619546813926-a78fa6372cd2") },
  { title: "Bananas (1 dozen)", description: "Naturally ripened bananas, rich in potassium.", category: "fruits", brand: "localfarm", price: 60, salePrice: 0, totalStock: 80, image: img("photo-1571771894821-ce9b6c11b08e") },
  { title: "Fresh Oranges (1kg)", description: "Sweet and tangy oranges, great source of Vitamin C.", category: "fruits", brand: "localfarm", price: 120, salePrice: 99, totalStock: 50, image: img("photo-1547514701-42782101795e") },
  { title: "Strawberries (250g)", description: "Sweet, fresh strawberries, perfect for desserts.", category: "fruits", brand: "localfarm", price: 150, salePrice: 0, totalStock: 8, image: img("photo-1464965911861-746a04b4bca6") },

  { title: "Fresh Tomatoes (1kg)", description: "Farm-fresh tomatoes, ideal for cooking and salads.", category: "vegetables", brand: "localfarm", price: 40, salePrice: 0, totalStock: 100, image: img("photo-1561136594-7f68413baa99") },
  { title: "Onions (1kg)", description: "Premium quality onions, essential for every kitchen.", category: "vegetables", brand: "localfarm", price: 35, salePrice: 0, totalStock: 120, image: img("photo-1618512496248-a07fe83aa8cb") },
  { title: "Potatoes (1kg)", description: "Farm-fresh potatoes, perfect for all your recipes.", category: "vegetables", brand: "localfarm", price: 30, salePrice: 25, totalStock: 150, image: img("photo-1518977676601-b53f82aba655") },
  { title: "Spinach Bunch (250g)", description: "Fresh leafy spinach, packed with iron and nutrients.", category: "vegetables", brand: "localfarm", price: 25, salePrice: 0, totalStock: 5, image: img("photo-1576045057995-568f588f82fb") },

  { title: "Amul Toned Milk (1L)", description: "Fresh toned milk, pasteurized and homogenized.", category: "dairy", brand: "amul", price: 58, salePrice: 0, totalStock: 60, image: img("photo-1550583724-b2692b85b150") },
  { title: "Amul Butter (500g)", description: "Creamy, delicious butter made from fresh cream.", category: "dairy", brand: "amul", price: 245, salePrice: 225, totalStock: 40, image: img("photo-1589985270826-4b7bb135bc9d") },
  { title: "Amul Cheese Slices (200g)", description: "Processed cheese slices, perfect for sandwiches.", category: "dairy", brand: "amul", price: 120, salePrice: 0, totalStock: 35, image: img("photo-1618164436241-4473940d1f5c") },
  { title: "Fresh Curd (400g)", description: "Thick and creamy curd, made fresh daily.", category: "dairy", brand: "amul", price: 45, salePrice: 0, totalStock: 0, image: img("photo-1488477181946-6428a0291777") },

  { title: "Whole Wheat Bread", description: "Soft and healthy whole wheat bread loaf.", category: "bakery", brand: "britannia", price: 45, salePrice: 0, totalStock: 55, image: img("photo-1509440159596-0249088772ff") },
  { title: "Britannia Marie Gold Biscuits", description: "Light and crispy tea-time biscuits.", category: "bakery", brand: "britannia", price: 35, salePrice: 30, totalStock: 90, image: img("photo-1558961363-fa8fdf82db35") },
  { title: "Parle-G Biscuits (Family Pack)", description: "The original glucose biscuits, loved by everyone.", category: "bakery", brand: "parle", price: 50, salePrice: 0, totalStock: 100, image: img("photo-1599490659213-e2b9527bd087") },
  { title: "Chocolate Croissants (Pack of 4)", description: "Buttery, flaky croissants filled with chocolate.", category: "bakery", brand: "localfarm", price: 160, salePrice: 0, totalStock: 7, image: img("photo-1555507036-ab1f4038808a") },

  { title: "Coca-Cola (2L)", description: "Refreshing carbonated soft drink.", category: "beverages", brand: "pepsico", price: 90, salePrice: 85, totalStock: 70, image: img("photo-1554866585-cd94860890b7") },
  { title: "Fresh Orange Juice (1L)", description: "100% natural orange juice, no added sugar.", category: "beverages", brand: "localfarm", price: 110, salePrice: 0, totalStock: 30, image: img("photo-1600271886742-f049cd451bba") },
  { title: "Nestlé Instant Coffee (100g)", description: "Rich and aromatic instant coffee.", category: "beverages", brand: "nestle", price: 280, salePrice: 260, totalStock: 25, image: img("photo-1497935586351-b67a49e012bf") },
  { title: "Pepsi (2L)", description: "Classic cola taste, best enjoyed chilled.", category: "beverages", brand: "pepsico", price: 90, salePrice: 0, totalStock: 65, image: img("photo-1629203851122-3726ecdf080e") },

  { title: "Nestlé Maggi Noodles (Pack of 4)", description: "India's favourite 2-minute instant noodles.", category: "packaged", brand: "nestle", price: 56, salePrice: 50, totalStock: 110, image: img("photo-1612929633738-8fe44f7ec841") },
  { title: "Lay's Potato Chips (90g)", description: "Crispy, classic salted potato chips.", category: "packaged", brand: "pepsico", price: 20, salePrice: 0, totalStock: 150, image: img("photo-1566478989037-eec170784d0b") },
];

async function run() {
  await mongoose.connect(
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ecommerce"
  );

  await Product.deleteMany({});
  await Product.insertMany(products);

  console.log(`Seeded ${products.length} products.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
