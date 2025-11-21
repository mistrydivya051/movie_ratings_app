const chai = require('chai');
const chaiHttp = require('chai-http');
const sinon = require('sinon');
const mongoose = require('mongoose');
const app = require('../index'); // Ensure this path is correct based on your project structure
const Movie = require('../models/Movie');
const Review = require('../models/Review');

const { expect } = chai;
chai.use(chaiHttp);

afterEach(() => {
    sinon.restore();
});

describe('Movie Ratings App', () => {
    describe('GET /', () => {
        it('should return the homepage with a list of movies', async () => {
            const mockMovies = [
                { _id: new mongoose.Types.ObjectId(), title: 'Inception', thumbnail: 'inception.jpg', rating: 4.5, description: 'A mind-bending thriller'  },
                { _id: new mongoose.Types.ObjectId(), title: 'The Matrix', thumbnail: 'the_matrix.jpg', rating: 4.7, description: 'A sci-fi classic' }
            ];

            sinon.stub(Movie, 'find').resolves(mockMovies);

            const res = await chai.request(app).get('/');

            expect(res).to.have.status(200);
            expect(res.text).to.include('Inception');
            expect(res.text).to.include('The Matrix');
        });
    });
    describe('GET /movies/:id', () => {
        it('should return the movie detail page with reviews', async () => {
            const mockMovie = { _id: new mongoose.Types.ObjectId(), title: 'Inception', thumbnail: 'inception.jpg', rating: 4, description: 'A mind-bending thriller' };
            const mockReviews = [
                { reviewer: 'Alice', rating: 5, comment: 'Amazing movie!' },
                { reviewer: 'Bob', rating: 4, comment: 'Great visuals and story.' }
            ];

            sinon.stub(Movie, 'findById').resolves(mockMovie);
            sinon.stub(Review, 'find').resolves(mockReviews);

            const res = await chai.request(app).get(`/movies/${mockMovie._id}`);

            expect(res).to.have.status(200);
            expect(res.text).to.include('Inception');
            expect(res.text).to.include('Amazing movie!');
            expect(res.text).to.include('Great visuals and story.');
        });
    });
});
