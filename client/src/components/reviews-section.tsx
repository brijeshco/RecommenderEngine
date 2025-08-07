import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Review, Newsletter } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function ReviewsSection() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [formData, setFormData] = useState({
    newsletterId: "",
    authorName: "",
    authorTitle: "",
    content: "",
  });
  const { toast } = useToast();

  const { data: reviews = [], isLoading: reviewsLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews"],
  });

  const { data: newsletters = [] } = useQuery<Newsletter[]>({
    queryKey: ["/api/newsletters"],
  });

  const submitReviewMutation = useMutation({
    mutationFn: async (reviewData: any) => {
      return apiRequest("POST", "/api/reviews", reviewData);
    },
    onSuccess: () => {
      toast({
        title: "Review submitted!",
        description: "Thank you for sharing your experience.",
      });
      setFormData({ newsletterId: "", authorName: "", authorTitle: "", content: "" });
      setRating(0);
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      queryClient.invalidateQueries({ queryKey: ["/api/newsletters"] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to submit review",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.newsletterId || !formData.authorName || !formData.content || rating === 0) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields and select a rating.",
        variant: "destructive",
      });
      return;
    }

    submitReviewMutation.mutate({
      ...formData,
      rating,
    });
  };

  const renderStars = (rating: number, interactive = false) => {
    return [...Array(5)].map((_, i) => (
      <button
        key={i}
        type="button"
        className={`text-2xl transition-colors ${
          interactive ? "hover:text-yellow-500" : ""
        } ${
          i < rating ? "text-yellow-400" : "text-gray-300"
        }`}
        onClick={interactive ? () => setRating(i + 1) : undefined}
        onMouseEnter={interactive ? () => setHoveredRating(i + 1) : undefined}
        onMouseLeave={interactive ? () => setHoveredRating(0) : undefined}
        disabled={!interactive}
      >
        <i className={`fas fa-star`}></i>
      </button>
    ));
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - new Date(date).getTime()) / 1000);
    
    if (diffInSeconds < 60) return "just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  };

  const getNewsletterName = (newsletterId: string) => {
    const newsletter = newsletters.find(n => n.id === newsletterId);
    return newsletter?.title || "Unknown Newsletter";
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Community Says
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real reviews from newsletter subscribers who found their perfect content through our platform.
          </p>
        </div>

        {reviewsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 animate-pulse">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, j) => (
                      <div key={j} className="w-4 h-4 bg-gray-300 rounded"></div>
                    ))}
                  </div>
                  <div className="w-16 h-4 bg-gray-300 rounded"></div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="h-4 bg-gray-300 rounded"></div>
                  <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                  <div>
                    <div className="w-24 h-4 bg-gray-300 rounded mb-1"></div>
                    <div className="w-16 h-3 bg-gray-300 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {reviews.slice(0, 6).map((review) => {
              const initials = review.authorName
                .split(' ')
                .map(name => name[0])
                .join('')
                .toUpperCase()
                .slice(0, 2);

              const gradients = [
                "from-purple-400 to-pink-400",
                "from-green-400 to-blue-400",
                "from-blue-400 to-purple-400",
                "from-green-400 to-teal-400",
                "from-yellow-400 to-orange-400",
                "from-indigo-400 to-purple-400",
              ];

              return (
                <div key={review.id} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1 text-yellow-400">
                      {renderStars(review.rating)}
                    </div>
                    <span className="text-sm text-gray-500">
                      {formatTimeAgo(review.createdAt!)}
                    </span>
                  </div>

                  <p className="text-gray-700 mb-4 leading-relaxed">{review.content}</p>

                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 bg-gradient-to-r ${
                      gradients[review.authorName.length % gradients.length]
                    } rounded-full flex items-center justify-center text-white font-bold`}>
                      {initials}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{review.authorName}</p>
                      {review.authorTitle && (
                        <p className="text-sm text-gray-500">{review.authorTitle}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-600">
                      <i className="fas fa-envelope mr-1 text-secondary"></i>
                      Review for: <span className="font-medium">{getNewsletterName(review.newsletterId)}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Review Submission Form */}
        <div className="bg-white rounded-2xl p-8 max-w-3xl mx-auto shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            <i className="fas fa-pen mr-2 text-secondary"></i>
            Share Your Experience
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Newsletter Name</label>
                <Select 
                  value={formData.newsletterId} 
                  onValueChange={(value) => setFormData({ ...formData, newsletterId: value })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a newsletter..." />
                  </SelectTrigger>
                  <SelectContent>
                    {newsletters.map((newsletter) => (
                      <SelectItem key={newsletter.id} value={newsletter.id}>
                        {newsletter.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Rating</label>
                <div className="flex items-center space-x-2">
                  {renderStars(hoveredRating || rating, true)}
                  <span className="text-sm text-gray-600 ml-2">
                    {rating > 0 ? `${rating} out of 5 stars` : "Click to rate"}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
              <Textarea
                rows={4}
                placeholder="Share your experience with this newsletter..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                <Input
                  type="text"
                  placeholder="Enter your name"
                  value={formData.authorName}
                  onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Title (Optional)</label>
                <Input
                  type="text"
                  placeholder="e.g., Designer, Developer"
                  value={formData.authorTitle}
                  onChange={(e) => setFormData({ ...formData, authorTitle: e.target.value })}
                />
              </div>
            </div>

            <div className="text-center">
              <Button
                type="submit"
                disabled={submitReviewMutation.isPending}
                className="bg-secondary text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                <i className="fas fa-paper-plane mr-2"></i>
                {submitReviewMutation.isPending ? "Submitting..." : "Submit Review"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
