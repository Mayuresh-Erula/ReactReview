import React, { useState } from 'react';

const ReviewForm = ({ onReviewSubmit }) => {
    const [username, setUsername] = useState('');
    const [comment, setComment] = useState('');
    const [rating, setRating] = useState(5); 

    const handleSubmit = (e) => {
        e.preventDefault();

        if (comment.trim() === "") {
            alert("Comment cannot be empty!");
            return;
        }

        const newReview = {
            username: username.trim() || 'Anonymous',
            comment: comment.trim(),
            rating: parseInt(rating),
            timestamp: new Date().toLocaleString(),
        };

        onReviewSubmit(newReview); 
        
        setUsername('');
        setComment('');
        setRating(5);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Write a Review</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Your Name:</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Anonymous"
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>
                
                <div className="mb-4">
                    <label htmlFor="rating" className="block text-sm font-medium text-gray-700 mb-1">Rating (1 to 5):</label>
                    <input
                        type="number"
                        id="rating"
                        value={rating}
                        onChange={(e) => setRating(Math.min(5, Math.max(1, e.target.value)))} 
                        min="1"
                        max="5"
                        required
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>

                <div className="mb-6">
                    <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">Comment:</label>
                    <textarea
                        id="comment"
                        rows="4"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your experience..."
                        required
                        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 resize-none"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition duration-300"
                >
                    Post Feedback
                </button>
            </form>
        </div>
    );
};

export default ReviewForm;