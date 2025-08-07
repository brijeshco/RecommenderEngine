import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function NewsletterDetail() {
  const [, params] = useRoute("/newsletter/:id");
  const [searchQuery, setSearchQuery] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewContent, setReviewContent] = useState("");
  const [reviewerName, setReviewerName] = useState("");

  const { data: newsletter } = useQuery({
    queryKey: ["newsletter", params?.id],
    queryFn: async () => {
      const response = await fetch(`/api/newsletters/${params?.id}`);
      if (!response.ok) throw new Error("Failed to fetch newsletter");
      return response.json();
    },
    enabled: !!params?.id,
  });

  const { data: reviews = [] } = useQuery({
    queryKey: ["newsletter-reviews", params?.id],
    queryFn: async () => {
      const response = await fetch(`/api/newsletters/${params?.id}/reviews`);
      if (!response.ok) throw new Error("Failed to fetch reviews");
      return response.json();
    },
    enabled: !!params?.id,
  });

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewContent.trim()) return;

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          newsletterId: params?.id,
          rating: reviewRating,
          content: reviewContent,
          reviewerName: reviewerName,
        }),
      });

      if (response.ok) {
        setReviewContent("");
        setReviewerName("");
        setReviewRating(5);
        // Refetch reviews
        window.location.reload();
      }
    } catch (error) {
      console.error("Failed to submit review:", error);
    }
  };

  if (!newsletter) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading newsletter details...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Newsletter Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded">
                  {newsletter.category}
                </span>
                <span className="text-sm text-gray-500">
                  {newsletter.frequency}
                </span>
              </div>
              
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {newsletter.title}
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed mb-6">
                {newsletter.description}
              </p>
              
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center space-x-2">
                  <div className="flex text-yellow-500">
                    {"★".repeat(Math.floor(newsletter.rating))}{"☆".repeat(5 - Math.floor(newsletter.rating))}
                  </div>
                  <span className="text-lg font-semibold">{newsletter.rating}</span>
                  <span className="text-gray-500">({newsletter.reviewCount} reviews)</span>
                </div>
                <div className="text-gray-600">
                  <i className="fas fa-users mr-2"></i>
                  {newsletter.subscriberCount.toLocaleString()} subscribers
                </div>
              </div>
              
              <div className="flex space-x-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  <i className="fas fa-envelope mr-2"></i>
                  Subscribe Now
                </Button>
                <Button variant="outline" size="lg">
                  <i className="fas fa-external-link-alt mr-2"></i>
                  Visit Website
                </Button>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Newsletter Info</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-gray-500">Publisher</span>
                  <p className="text-gray-900">{newsletter.publisher || "DiscoverMail"}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Frequency</span>
                  <p className="text-gray-900">{newsletter.frequency}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Category</span>
                  <p className="text-gray-900">{newsletter.category}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Subscribers</span>
                  <p className="text-gray-900">{newsletter.subscriberCount.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Reviews ({reviews.length})
          </h2>
          
          {reviews.length > 0 ? (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">{review.reviewerName}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="flex text-yellow-500">
                          {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{review.content}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">
              No reviews yet. Be the first to review this newsletter!
            </p>
          )}
        </div>

        {/* Write Review Section */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Write a Review</h2>
          
          <form onSubmit={handleSubmitReview} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <Input
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Enter your name"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rating
                </label>
                <div className="flex items-center space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className={`text-2xl ${
                        star <= reviewRating ? "text-yellow-500" : "text-gray-300"
                      } hover:text-yellow-500 transition-colors`}
                    >
                      ★
                    </button>
                  ))}
                  <span className="text-sm text-gray-600 ml-2">
                    {reviewRating} star{reviewRating !== 1 ? "s" : ""}
                  </span>
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Review
              </label>
              <Textarea
                value={reviewContent}
                onChange={(e) => setReviewContent(e.target.value)}
                placeholder="Share your thoughts about this newsletter..."
                rows={4}
                required
              />
            </div>
            
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              Submit Review
            </Button>
          </form>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}