const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: { type: String, required: [true, 'Movie title is required'] },
    thumbnail: { type: String, required: [true, 'Thumbnail URL is required'] },
    rating: { type: Number, min: 0, max: 5, required: [true, 'Rating is required'] },
    description: { type: String, required: [true, 'Description is required'] },
});

module.exports = mongoose.model('Movie', movieSchema);

