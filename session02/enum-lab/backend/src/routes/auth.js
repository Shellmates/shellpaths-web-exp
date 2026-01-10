const express = require('express');
const User = require('../models/User');
const { signToken } = require('../middleware/auth');

const router = express.Router();

router.post('/register', async (req, res) => {
  const username = String(req.body?.username || '').trim();
  const password = String(req.body?.password || '').trim();

  if (!username || !password) {
    return res.status(400).json({ error: 'missing_credentials' });
  }

  const existing = await User.findOne({ username }).lean();
  if (existing) {
    return res.status(409).json({ error: 'username_taken' });
  }

  const user = await User.create({ username, password });
  return res.status(201).json({
    user: {
      id: user._id.toString(),
      username: user.username,
      token: signToken(user)
    }
  });
});

router.post('/login', async (req, res) => {
  const username = String(req.body?.username || '').trim();
  const password = String(req.body?.password || '').trim();

  const user = await User.findOne({ username });
  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'invalid_credentials' });
  }

  return res.json({
    user: {
      id: user._id.toString(),
      username: user.username,
      token: signToken(user)
    }
  });
});

module.exports = router;
