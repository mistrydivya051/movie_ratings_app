const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
    reviewer: { type: String, required: [true, 'Reviewer name is required'] },
    rating: { type: Number, min: 0, max: 5, required: [true, 'Rating is required'] },
    comment: { type: String, required: [true, 'Comment is required'] },
});

module.exports = mongoose.model('Review', reviewSchema);
