import express from 'express';
import auth from '../middleware/auth.js';
import Post from '../models/Post.js';
import Message from '../models/Message.js';

const router = express.Router();

router.post('/posts', auth, async (req, res) => {
  const post = await Post.create({ ...req.body, user: req.user.id });
  res.json(post);
});

router.get('/posts', auth, async (_req, res) => {
  const posts = await Post.find().populate('user', 'name region').sort({ createdAt: -1 }).lean();
  res.json(posts);
});

router.post('/posts/:id/like', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  const liked = post.likes.some((x) => x.toString() === req.user.id);
  post.likes = liked ? post.likes.filter((x) => x.toString() !== req.user.id) : [...post.likes, req.user.id];
  await post.save();
  res.json(post);
});

router.post('/posts/:id/comment', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.comments.push({ user: req.user.id, text: req.body.text });
  await post.save();
  res.json(post);
});

router.post('/messages', auth, async (req, res) => {
  const message = await Message.create({ ...req.body, from: req.user.id });
  res.json(message);
});

router.get('/messages/:userId', auth, async (req, res) => {
  const messages = await Message.find({
    $or: [
      { from: req.user.id, to: req.params.userId },
      { from: req.params.userId, to: req.user.id }
    ]
  }).sort({ createdAt: 1 });
  res.json(messages);
});

router.patch('/messages/:id/status', auth, async (req, res) => {
  const message = await Message.findByIdAndUpdate(req.params.id, { orderStatus: req.body.orderStatus }, { new: true });
  res.json(message);
});

export default router;
