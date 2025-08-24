require('dotenv').config();
const { connectDB } = require('../src/db');
const User = require('../src/models/User');
const bcrypt = require('bcrypt');

(async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    const email = 'admin@krusty.com';
    const password = 'admin123';
    const existing = await User.findOne({ email });
    if (!existing) {
      const passwordHash = await bcrypt.hash(password, 12);
      await User.create({ email, passwordHash, role: 'admin' });
      console.log('✅ Admin created:', email, '(password:', password, ')');
    } else {
      console.log('ℹ️ Admin already exists:', email);
    }
    process.exit(0);
  } catch (e) {
    console.error('Seed error:', e);
    process.exit(1);
  }
})();
