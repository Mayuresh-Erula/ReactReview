import React from 'react'
import { useState, useEffect } from 'react'
import ReviewForm from './ReviewForm'
import ReviewCard from './ReviewCard'

const STORAGE_KEY = 'customer_reviews';

const useLocalStorage = (key, defaultValue=[])=>{
    const [state, setState] = useState(()=> {
        try {
            const storedValue = localStorage.getItem(key);
            return storedValue ? JSON.parse(storedValue) : defaultValue;
        } catch(error) {
            console.error('Error reading state from LocalStorage: ', error);
            return defaultValue;    
        }
    });

    useEffect(() => {
    try{
        localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
        console.error('Error saving state to LocalStorage: ', error);
    }
  }, [key, state]);

  return [state, setState];
};

const ReviewSystem = () => {
    const [reviews, setReviews] = useLocalStorage(STORAGE_KEY);

    const handleReviewSubmit = (newReview) => {
        setReviews((prevReviews)=> [newReview, ...prevReviews]);
    }

  return (
    <div className='min-h-screen bg-gray-50 p-6 md:p-10'>
        <header className='text-center mb-12'>
            <h1 className=' text-5xl font-extrabold text-gray-900 italic underline' >
                Customer Feedback Portal
            </h1>
        </header>

        <main className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-9'>

            <div className='lg:col-span-2'>
                <ReviewForm onReviewSubmit={handleReviewSubmit}/>
            </div>

            <div className='col-span-2'>
                <div className='bg-gray-100 p-6 rounded-2xl shadow-inner'>
                    <h2 className='text-2xl font-bold mb-6
                    text-gray-900'>
                        Recent Reveiws({reviews.length})
                    </h2>


                    <div className='space-y-4'>
                        {reviews.length > 0 ? (
                                reviews.map((review, index) => (
                                    <ReviewCard key={review.timestamp + index} review={review} />
                                ))
                            ) : (
                                <p className="text-gray-500 italic p-6 text-center text-shadow-md">
                                    No reviews yet. Be the first to post one!
                                </p>
                            )}
                    </div>
                </div>
            </div>

        </main>

    </div>
  )
}

export default ReviewSystem