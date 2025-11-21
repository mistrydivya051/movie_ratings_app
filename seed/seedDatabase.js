const Movie = require('../models/Movie');
const Review = require('../models/Review');
const connectDB = require('../config/db');

const seedDatabase = async () => {
    try {
        await connectDB();
        
        // Clear existing data
        await Movie.deleteMany({});
        await Review.deleteMany({});
        
        const seedMovies = [
            { title: 'Movie Title 1', thumbnail: '/placeholder.jpg', rating: 4, description: 'Description for Movie 1' },
            { title: 'Movie Title 2', thumbnail: '/placeholder.jpg', rating: 5, description: 'Description for Movie 2' },
            { title: 'Movie Title 3', thumbnail: '/placeholder.jpg', rating: 3, description: 'Description for Movie 3' },
        ];

        // Seed movies
        const insertedMovies = await Movie.insertMany(seedMovies);
        console.log('Movies seeded:', insertedMovies);

        const seedReviews = [
            { movie: insertedMovies[0]._id, reviewer: 'Alice', rating: 4, comment: 'Great movie!' },
            { movie: insertedMovies[0]._id, reviewer: 'Bob', rating: 3, comment: 'It was okay.' },
            { movie: insertedMovies[1]._id, reviewer: 'Charlie', rating: 5, comment: 'Loved it!' }
        ];

        // Seed reviews
        const insertedReviews = await Review.insertMany(seedReviews);
        console.log('Reviews seeded:', insertedReviews);
        
        console.log('Database seeding completed!');
        process.exit();
    } 
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();