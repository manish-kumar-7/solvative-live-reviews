const mongoose = require('mongoose');
const Review = require('../models/Review');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const validateReview = (title, content) => {
  if (typeof title !== 'string' || !title.trim()) {
    return 'Title is required';
  }
  if (typeof content !== 'string' || !content.trim()) {
    return 'Content is required';
  }
  return null;
};

exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch reviews', error: error.message });
  }
};

exports.getReviewById = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid review ID' });
    }

    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }
    res.status(200).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch review', error: error.message });
  }
};

exports.createReview = async (req, res) => {
  try {
    const { title, content } = req.body;
    const validationError = validateReview(title, content);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const review = await Review.create({ title: title.trim(), content: content.trim() });
    req.app.get('io').emit('review_created', review);
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Unable to create review', error: error.message });
  }
};

exports.updateReview = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid review ID' });
    }

    const { title, content } = req.body;
    const validationError = validateReview(title, content);
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { title: title.trim(), content: content.trim() },
      { new: true, runValidators: true }
    );
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    req.app.get('io').emit('review_updated', review);
    res.status(200).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Unable to update review', error: error.message });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid review ID' });
    }

    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    req.app.get('io').emit('review_deleted', { id: String(review._id) });
    res.status(200).json({ message: 'Review deleted successfully', id: String(review._id) });
  } catch (error) {
    res.status(500).json({ message: 'Unable to delete review', error: error.message });
  }
};
