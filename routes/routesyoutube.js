const express = require('express');
const router = express.Router();
const Youtube = require('../schema/youtube');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const uploadDir = path.join(__dirname, '../public/uploads/resources');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });
// @route   PUT /api/youtube/:id
// @desc    Update a video by ID (supports image upload)
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const updateData = {
      title: req.body.title,
      linkUrl: req.body.linkUrl,
      description: req.body.description
    };
    if (req.file) {
      updateData.imageUrl = 'uploads/resources/' + req.file.filename;
    }
    const updated = await Youtube.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updated) {
      return res.status(404).json({ message: 'Video not found' });
    }
    res.status(200).json({ message: 'Video updated', video: updated });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update', error: err.message });
  }
});
// ...existing code...
// @route   GET /api/youtube/page/:targetPage
// @desc    Get all YouTube videos for a specific target page
router.get('/page/:targetPage', async (req, res) => {
  try {
    const videos = await Youtube.find({ targetPage: req.params.targetPage }).sort({ createdAt: -1 });
    res.status(200).json(videos);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// @route   POST /api/youtube
// @desc    Create a new YouTube video entry
router.post('/', async (req, res) => {
  try {
    const { title, imageUrl, linkUrl, description, targetPage } = req.body;

    if (!title || !imageUrl || !linkUrl || !description || !targetPage) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const newVideo = new Youtube({ title, imageUrl, linkUrl, description, targetPage });
    await newVideo.save();

    res.status(201).json({ message: 'Video saved successfully!', video: newVideo });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// @route   GET /api/youtube
// @desc    Get all YouTube videos
router.get('/', async (req, res) => {
  try {
    const videos = await Youtube.find().sort({ createdAt: -1 });
    res.status(200).json(videos);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// @route   DELETE /api/youtube/:id
// @desc    Delete a video by ID
router.delete('/:id', async (req, res) => {
  try {
    await Youtube.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Video deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete', error: err.message });
  }
});

module.exports = router;
