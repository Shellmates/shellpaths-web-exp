const express = require('express');
const authRoutes = require('./routes/auth');
const blogRoutes = require('./routes/blogs');
const internalRoutes = require('./routes/internal');
const { connectToDatabase } = require('./config/db');
const { PORT, MONGO_URL } = require('./config');

const app = express();

app.set('trust proxy', true);
app.use(express.json({ limit: '20kb' }));

app.use('/api', authRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/internal', internalRoutes);

app.use((req, res) => res.status(404).send('Not Found'));

async function start() {
  try {
    await connectToDatabase(MONGO_URL);
    app.listen(PORT, () => {
      console.log(`Blog lab API running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB', error);
    process.exit(1);
  }
}

start();
