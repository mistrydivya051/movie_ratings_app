
const express = require('express');
const morgan = require('morgan');
const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const Movie = require('./models/Movie');
const Review = require('./models/Review');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


// Routes
app.get('/', async (req, res) => {
    try {
        const movies = await Movie.find();
        res.render('index', { movies });
    } 
    catch (error) {
        console.error("Error fetching movies:", error);
        res.status(500).send('Server Error');
    }
});

app.get('/movies/:id', async (req, res) => {
    try {
        //const movie = await Movie.findById(req.params.id).populate('reviews');
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).send('Movie not found');
        }
        const reviews = await Review.find({ movie: movie._id });
        movie.reviews = reviews;

        res.render('movie', { movie });
    } catch (error) {
        console.error("Error fetching movie:", error);
        res.status(500).send('Server Error');
    }
});

app.get('/review', async (req, res) => {
    try {
        const movies = await Movie.find();
        res.render('review', { movies });
    } 
    catch (error) {
        console.error("Error fetching movies for review:", error);
        res.status(500).send('Server Error');
    }
});

app.post('/review', async (req, res) => {
    const { movieId, reviewer, rating, comment } = req.body;
    try {
        const movie = await Movie.findById(movieId);
        if (!movie) {
            return res.status(404).send('Movie not found');
        }

        const newReview = new Review({
            movie: movieId,
            reviewer,
            rating,
            comment
        });
        
        await newReview.save();
        res.redirect(`/movies/${movieId}`);
    } catch (error) {
        console.error("Error submitting review:", error);
        res.status(500).send('Server Error');
    }
});

if (require.main === module) {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  }).catch(err => {
    console.error('DB connection failed:', err);
    process.exit(1);
  });
}

module.exports = app;
