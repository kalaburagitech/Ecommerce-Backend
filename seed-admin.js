const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function run() {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ecommerce");

  const email = "admin@freshkart.com";
  const password = "Admin@123";

  const existing = await User.findOne({ email });
  if (existing) {
    existing.role = "admin";
    await existing.save();
    console.log("Existing user promoted to admin:", email);
  } else {
    const hashPassword = await bcrypt.hash(password, 12);
    await User.create({ userName: "admin", email, password: hashPassword, role: "admin" });
    console.log("Admin created:", email, "/ password:", password);
  }

  await mongoose.disconnect();
}

run().catch((err) => { console.error(err); process.exit(1); });
