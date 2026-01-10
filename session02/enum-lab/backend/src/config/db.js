const mongoose = require('mongoose');
const User = require('../models/User');
const Blog = require('../models/Blog');

async function seedIfEmpty() {
  const count = await User.countDocuments();
  if (count > 0) {
    return;
  }

  const demoUser = await User.create({ username: 'demo', password: 'demo' });
  await Blog.create([
    {
      title: 'Welcome to the lab',
      body: 'This is a published sample post.',
      authorId: demoUser._id,
      author: demoUser.username,
      published: true
    },
    {
      title: 'Draft: training outline',
      body: 'Draft posts are hidden from the public list.',
      authorId: demoUser._id,
      author: demoUser.username,
      published: false
    }
  ]);
}

async function connectToDatabase(uri) {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  await seedIfEmpty();
  return mongoose.connection;
}

module.exports = { connectToDatabase };
