const express = require('express');
const mongoose = require('mongoose');
const Blog = require('../models/Blog');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/staff', async (req, res) => {
  const allBlogs = await Blog.find({}).sort({ createdAt: -1 }).lean();
  return res.json({
    mode: 'staff',
    blogs: allBlogs,
    note: 'internal view includes drafts'
  });
});

router.get('/', async (req, res) => {
  const mode = String(req.query.mode || '').trim().toLowerCase();

  if (mode && mode !== 'staff') {
    return res.status(500).json({ error: 'invalid_mode' });
  }

  if (mode === 'staff') {
    const allBlogs = await Blog.find({}).sort({ createdAt: -1 }).lean();
    return res.json({
      mode: 'staff',
      blogs: allBlogs,
      note: 'internal view includes drafts'
    });
  }

  const publishedBlogs = await Blog.find({ published: true })
    .sort({ createdAt: -1 })
    .lean();

  return res.json({ blogs: publishedBlogs });
});

router.post('/', requireAuth, async (req, res) => {
  const title = String(req.body?.title || '').trim();
  const body = String(req.body?.body || '').trim();
  const published = Boolean(req.body?.published);

  if (!title || !body) {
    return res.status(400).json({ error: 'missing_fields' });
  }

  const blog = await Blog.create({
    title,
    body,
    authorId: req.user._id,
    author: req.user.username,
    published
  });

  return res.status(201).json({ blog });
});

router.put('/', async (req, res) => {
  const newId = String(req.body?.id || '').trim();
  const newTitle = String(req.body?.new_title || '').trim();
  const newBody = String(req.body?.new_body || '').trim();

  if (!newId) {
    return res.status(400).json({ error: 'missing id' });
  }
  if (!newTitle) {
    return res.status(400).json({ error: 'missing new_title' });
  }
  if (!newBody) {
    return res.status(400).json({ error: 'missing new_body' });
  }
  if (!mongoose.Types.ObjectId.isValid(newId)) {
    return res.status(400).json({ error: 'invalid id' });
  }

  const blog = await Blog.findByIdAndUpdate(
    newId,
    { title: newTitle, body: newBody },
    { new: true }
  );

  if (!blog) {
    return res.status(404).json({ error: 'blog_not_found' });
  }

  return res.json({ blog });
});

module.exports = router;
