const mongoose = require('mongoose');

async function connectDB(uri) {
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, {
    // options can be omitted for modern Mongoose
  });
  console.log('✅ MongoDB connected:', mongoose.connection.host);
}

module.exports = { connectDB };
