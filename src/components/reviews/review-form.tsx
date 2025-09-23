// src/components/reviews/review-form.tsx
"use client";

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { addReview, getReviewsByMonumentId } from '@/lib/reviews';
import { moderateReview } from '@/ai/flows/review-moderation-flow';
import { analyzeReviewSentiment } from '@/ai/flows/review-analysis-flow';
import { Card, CardContent } from '../ui/card';
import { Loader2 } from 'lucide-react';

const reviewSchema = z.object({
  rating: z.number().min(1, 'Please select a rating').max(5),
  comment: z.string().min(10, 'Comment must be at least 10 characters long.'),
});

type ReviewFormData = z.infer<typeof reviewSchema>;

export default function ReviewForm({ monumentId }: { monumentId: string }) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [_, setReviews] = useState(() => getReviewsByMonumentId(monumentId));

  const form = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 0,
      comment: '',
    },
  });

  const { control, handleSubmit, watch, formState: { errors } } = form;
  const rating = watch('rating');

  const onSubmit = async (data: ReviewFormData) => {
    setIsLoading(true);
    try {
      // 1. Moderate review content
      const moderationResult = await moderateReview({ reviewText: data.comment });

      if (moderationResult.decision !== 'allow') {
        toast({
          variant: 'destructive',
          title: 'Review Cannot Be Submitted',
          description: `Reason: ${moderationResult.reasoning}. Please revise your comment.`,
        });
        setIsLoading(false);
        return;
      }
      
      // 2. (Optional) Analyze sentiment
      const sentimentResult = await analyzeReviewSentiment({ reviewText: data.comment });
      console.log('Review Sentiment:', sentimentResult);


      // 3. Add the review (mocked)
      addReview(monumentId, {
        id: `review-${Date.now()}`,
        author: 'New User', // In a real app, get this from auth
        rating: data.rating,
        comment: data.comment,
        timestamp: new Date().toISOString(),
      });

      // 4. Update the UI
      setReviews(getReviewsByMonumentId(monumentId)); // Re-fetch reviews
      form.reset();

      toast({
        title: 'Review Submitted!',
        description: 'Thank you for your feedback.',
      });

    } catch (error) {
      console.error('Failed to submit review:', error);
      toast({
        variant: 'destructive',
        title: 'Submission Error',
        description: 'Could not submit your review. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Your Rating</Label>
            <Controller
              name="rating"
              control={control}
              render={({ field }) => (
                <div className="flex items-center gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={cn(
                        'w-8 h-8 cursor-pointer transition-colors',
                        rating >= star
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-muted-foreground/50'
                      )}
                      onClick={() => field.onChange(star)}
                    />
                  ))}
                </div>
              )}
            />
            {errors.rating && (
              <p className="text-sm font-medium text-destructive mt-1">{errors.rating.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="comment">Your Comment</Label>
            <Controller
              name="comment"
              control={control}
              render={({ field }) => (
                <Textarea
                  id="comment"
                  className="mt-2"
                  placeholder="Share your experience..."
                  {...field}
                />
              )}
            />
            {errors.comment && (
              <p className="text-sm font-medium text-destructive mt-1">{errors.comment.message}</p>
            )}
          </div>

          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Submit Review
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
