const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // This will connect to your MongoDB Atlas Cloud DB
    // We use a dummy string for now. You must replace this in .env!
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/arc_dev');
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
