// src/components/reviews/review-list.tsx
"use client";

import React, { useState, useEffect } from 'react';
import { getReviewsByMonumentId, type Review } from '@/lib/reviews';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import StarRating from './star-rating';
import { Separator } from '../ui/separator';

export default function ReviewList({ monumentId }: { monumentId: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    // In a real app, you would fetch this from an API.
    // For now, we use our mock data. We also use an interval
    // to "poll" for new reviews submitted via the form.
    const interval = setInterval(() => {
        setReviews(getReviewsByMonumentId(monumentId));
    }, 1000);

    return () => clearInterval(interval);
  }, [monumentId]);

  const averageRating = reviews.length > 0 
    ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length 
    : 0;

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-4 mb-6">
            <div className="text-4xl font-bold">{averageRating.toFixed(1)}</div>
            <div>
                <StarRating rating={averageRating} className="text-2xl" />
                <p className="text-sm text-muted-foreground">{reviews.length} reviews</p>
            </div>
        </div>
        <ScrollArea className="h-80 pr-4">
          {reviews.length > 0 ? (
            <div className="space-y-6">
              {reviews.map((review, index) => (
                <div key={review.id}>
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold">{review.author}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatDistanceToNow(new Date(review.timestamp), { addSuffix: true })}
                        </p>
                      </div>
                      <StarRating rating={review.rating} className="mt-1" />
                      <p className="text-sm mt-2 text-muted-foreground">{review.comment}</p>
                    </div>
                  </div>
                  {index < reviews.length - 1 && <Separator className="mt-6"/>}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground h-full flex items-center justify-center">
              <p>No reviews yet. Be the first to share your experience!</p>
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
