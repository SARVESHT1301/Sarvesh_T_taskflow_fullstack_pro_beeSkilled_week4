const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    console.warn("⚠️  Server continuing without database. Whitelist your IP in MongoDB Atlas.");
    // Note: Commented out to allow testing frontend UI
    // process.exit(1);
  }
};

module.exports = connectDB;
