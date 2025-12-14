import React from 'react'



const getStarRating = (rating) => {
    const numRating = parseInt(rating);
    const filledStar = '★';
    const emptyStar = '☆';
    return filledStar.repeat(numRating) + emptyStar.repeat(5 - numRating);
};

const ReviewCard = ({ review }) => {
    const { username, comment, rating, timestamp } = review;

    return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition duration-300">
            <p className="text-2xl font-bold text-yellow-500 mb-2">
                {getStarRating(rating)}
            </p>
            <p className="text-gray-700 italic mb-3">
                "{comment}"
            </p>
            <div className="pt-2 border-t border-gray-100 text-sm">
                <p className="font-semibold text-indigo-600">
                    — {username || 'Anonymous'}
                </p>
                <p className="text-gray-500 mt-1">
                    Submitted: {timestamp}
                </p>
            </div>
        </div>
    );
};

export default ReviewCard