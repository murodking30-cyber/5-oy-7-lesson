const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to db");
  } catch (error) {
    console.log(error.message);
    process.exit(1); // db ulanmasa server to‘xtaydi
  }
}

module.exports = connectDB;