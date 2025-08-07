import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Reviews() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRating, setFilterRating] = useState<number | null>(null);

  const { data: reviews = [] } = useQuery({
    queryKey: ["reviews"],
    queryFn: async () => {
      const response = await fetch("/api/reviews");
      if (!response.ok) throw new Error("Failed to fetch reviews");
      return response.json();
    },
  });

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = !searchQuery || 
      review.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.reviewerName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRating = !filterRating || review.rating >= filterRating;
    
    return matchesSearch && matchesRating;
  });

  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Newsletter Reviews
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Read authentic reviews from our community of newsletter subscribers.
          </p>
          <div className="mt-4 flex items-center justify-center space-x-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{reviews.length}</div>
              <div className="text-sm text-gray-500">Total Reviews</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{averageRating.toFixed(1)}</div>
              <div className="text-sm text-gray-500">Average Rating</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search reviews..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Filter by rating:</span>
              {[5, 4, 3, 2, 1].map(rating => (
                <Button
                  key={rating}
                  variant={filterRating === rating ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterRating(filterRating === rating ? null : rating)}
                >
                  {rating}★+
                </Button>
              ))}
              {filterRating && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFilterRating(null)}
                >
                  Clear
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {filteredReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {review.reviewerName}
                  </h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="flex text-yellow-500">
                      {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                  Newsletter Review
                </span>
              </div>
              <p className="text-gray-700 leading-relaxed">{review.content}</p>
            </div>
          ))}
          
          {filteredReviews.length === 0 && (
            <div className="text-center py-12">
              <i className="fas fa-search text-4xl text-gray-300 mb-4"></i>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews found</h3>
              <p className="text-gray-500">
                {searchQuery || filterRating 
                  ? "Try adjusting your search or filter criteria."
                  : "Be the first to leave a review!"
                }
              </p>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}