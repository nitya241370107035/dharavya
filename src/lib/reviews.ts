// src/lib/reviews.ts
import type { Review } from './types';

const allReviews: Record<string, Review[]> = {
  "taj-mahal": [
    {
      id: "review-1",
      author: "Alice",
      rating: 5,
      comment: "Absolutely breathtaking. A must-see wonder of the world. The AR model in the app is stunning!",
      timestamp: "2024-05-10T14:48:00.000Z",
    },
    {
      id: "review-2",
      author: "Bob",
      rating: 4,
      comment: "Incredible architecture, but it was very crowded. The app's fun facts were a great companion.",
      timestamp: "2024-05-08T11:20:00.000Z",
    },
  ],
  "lotus-temple": [
    {
      id: "review-3",
      author: "Charlie",
      rating: 5,
      comment: "A place of incredible peace and serenity. The unique design is even more impressive in person.",
      timestamp: "2024-04-22T09:05:00.000Z",
    },
  ],
  "charminar": [
     {
      id: "review-4",
      author: "David",
      rating: 4,
      comment: "The heart of Hyderabad! The area is bustling with energy. The 3D model helped me appreciate the details I missed.",
      timestamp: "2024-05-01T18:30:00.000Z",
    },
     {
      id: "review-5",
      author: "Eve",
      rating: 3,
      comment: "It's a beautiful monument but the traffic around it is chaotic. Best to visit early in the morning.",
      timestamp: "2024-04-15T07:00:00.000Z",
    },
  ]
};

// In-memory "database" for reviews
let mockReviews: Record<string, Review[]> = JSON.parse(JSON.stringify(allReviews));

// Function to get reviews for a specific monument
export const getReviewsByMonumentId = (monumentId: string): Review[] => {
  return mockReviews[monumentId] || [];
};

// Function to add a new review
export const addReview = (monumentId: string, review: Review) => {
  if (!mockReviews[monumentId]) {
    mockReviews[monumentId] = [];
  }
  // Add to the beginning of the array to show newest first
  mockReviews[monumentId].unshift(review);
};
