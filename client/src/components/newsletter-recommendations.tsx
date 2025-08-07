import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Newsletter } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface NewsletterRecommendationsProps {
  selectedPreferences: string[];
  searchQuery: string;
  categoryFilter: string;
  sortBy: string;
  onCategoryChange: (category: string) => void;
  onSortChange: (sort: string) => void;
}

export default function NewsletterRecommendations({
  selectedPreferences,
  searchQuery,
  categoryFilter,
  sortBy,
  onCategoryChange,
  onSortChange,
}: NewsletterRecommendationsProps) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  const { data: newsletters = [], isLoading } = useQuery<Newsletter[]>({
    queryKey: ["/api/newsletters", { category: categoryFilter, search: searchQuery, sort: sortBy }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (categoryFilter !== "all") params.append("category", categoryFilter);
      if (searchQuery) params.append("search", searchQuery);
      if (sortBy) params.append("sort", sortBy);
      
      const response = await fetch(`/api/newsletters?${params}`);
      if (!response.ok) throw new Error("Failed to fetch newsletters");
      return response.json();
    },
  });

  const toggleFavorite = (newsletterId: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(newsletterId)) {
      newFavorites.delete(newsletterId);
      toast({
        title: "Removed from favorites",
        description: "Newsletter removed from your favorites list.",
      });
    } else {
      newFavorites.add(newsletterId);
      toast({
        title: "Added to favorites",
        description: "Newsletter added to your favorites list.",
      });
    }
    setFavorites(newFavorites);
  };

  const subscribeToNewsletter = (newsletter: Newsletter) => {
    toast({
      title: "Redirecting to newsletter",
      description: `Opening ${newsletter.title} subscription page...`,
    });
    // In a real app, this would redirect to the newsletter's subscription page
  };

  const filteredNewsletters = selectedPreferences.length > 0
    ? newsletters.filter(newsletter => selectedPreferences.includes(newsletter.category))
    : newsletters;

  return (
    <>
      {/* Search and Filter Bar */}
      <section className="py-8 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <Input
                  type="text"
                  placeholder="Search newsletters by name, topic, or author..."
                  value={searchQuery}
                  onChange={(e) => {}}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Select value={categoryFilter} onValueChange={onCategoryChange}>
                <SelectTrigger className="px-4 py-3 bg-white border border-gray-300 rounded-lg">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="health">Health</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="lifestyle">Lifestyle</SelectItem>
                  <SelectItem value="news">News</SelectItem>
                  <SelectItem value="gaming">Gaming</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={sortBy} onValueChange={onSortChange}>
                <SelectTrigger className="px-4 py-3 bg-white border border-gray-300 rounded-lg">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="most_popular">Most Popular</SelectItem>
                  <SelectItem value="highest_rated">Highest Rated</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="most_reviewed">Most Reviewed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <i className="fas fa-magic mr-3 text-secondary"></i>
              Your Personalized Recommendations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {selectedPreferences.length > 0
                ? `Based on your interests in ${selectedPreferences.join(", ")}, here are newsletters we think you'll love.`
                : "Discover amazing newsletters from our curated collection."
              }
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-pulse">
                  <div className="w-full h-48 bg-gray-300"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-300 rounded w-20 mb-3"></div>
                    <div className="h-6 bg-gray-300 rounded mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded mb-4"></div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-4 bg-gray-300 rounded w-24"></div>
                      <div className="h-4 bg-gray-300 rounded w-32"></div>
                    </div>
                    <div className="h-10 bg-gray-300 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNewsletters.map((newsletter) => {
                const isFavorite = favorites.has(newsletter.id);
                const categoryColors = {
                  design: "bg-secondary/10 text-secondary",
                  lifestyle: "bg-green-100 text-green-800",
                  technology: "bg-blue-100 text-blue-800",
                  health: "bg-green-100 text-green-800",
                  business: "bg-yellow-100 text-yellow-800",
                  education: "bg-indigo-100 text-indigo-800",
                  news: "bg-red-100 text-red-800",
                  gaming: "bg-purple-100 text-purple-800",
                };

                const gradients = [
                  "from-purple-400 to-pink-400",
                  "from-green-400 to-blue-400",
                  "from-blue-400 to-purple-400",
                  "from-green-400 to-teal-400",
                  "from-yellow-400 to-orange-400",
                  "from-indigo-400 to-purple-400",
                ];

                return (
                  <div
                    key={newsletter.id}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group"
                  >
                    {newsletter.imageUrl && (
                      <img
                        src={newsletter.imageUrl}
                        alt={newsletter.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}

                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          categoryColors[newsletter.category as keyof typeof categoryColors] || "bg-gray-100 text-gray-800"
                        }`}>
                          {newsletter.category.charAt(0).toUpperCase() + newsletter.category.slice(1)}
                        </span>
                        <div className="flex items-center space-x-1 text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <i
                              key={i}
                              className={`${
                                i < Math.floor(newsletter.rating) ? "fas" : "far"
                              } fa-star`}
                            ></i>
                          ))}
                          <span className="text-gray-600 ml-1 text-sm">{newsletter.rating}</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-2">{newsletter.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{newsletter.description}</p>

                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <div className={`w-8 h-8 bg-gradient-to-r ${
                            gradients[newsletter.title.length % gradients.length]
                          } rounded-full flex items-center justify-center text-white text-sm font-bold`}>
                            {newsletter.title.split(' ').map(word => word[0]).join('').slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{newsletter.author}</p>
                            <p className="text-sm text-gray-500">{newsletter.frequency}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">
                            {(newsletter.subscriberCount / 1000).toFixed(1)}K subscribers
                          </p>
                          <p className="text-sm text-accent font-medium">
                            {newsletter.reviewCount.toLocaleString()} reviews
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Link href={`/newsletter/${newsletter.id}`} className="flex-1">
                          <Button
                            variant="outline"
                            className="w-full border-primary text-primary hover:bg-primary hover:text-white font-medium"
                          >
                            <i className="fas fa-eye mr-2"></i>View Details
                          </Button>
                        </Link>
                        <Button
                          onClick={() => subscribeToNewsletter(newsletter)}
                          className="flex-1 bg-primary text-white hover:bg-blue-700 font-medium"
                        >
                          <i className="fas fa-plus mr-2"></i>Subscribe
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => toggleFavorite(newsletter.id)}
                          className={`p-2 transition-colors ${
                            isFavorite
                              ? "text-red-500 hover:text-red-600"
                              : "text-gray-400 hover:text-red-500"
                          }`}
                        >
                          <i className={`${isFavorite ? "fas" : "far"} fa-heart`}></i>
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {!isLoading && filteredNewsletters.length === 0 && (
            <div className="text-center py-12">
              <i className="fas fa-search text-4xl text-gray-400 mb-4"></i>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No newsletters found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </div>
          )}

          {!isLoading && filteredNewsletters.length > 0 && (
            <div className="text-center mt-12">
              <Button variant="outline" className="bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium">
                <i className="fas fa-plus mr-2"></i>
                Load More Recommendations
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
