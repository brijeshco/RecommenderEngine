import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";

export default function Categories() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: newsletters = [] } = useQuery({
    queryKey: ["newsletters", selectedCategory],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedCategory) params.append("category", selectedCategory);
      
      const response = await fetch(`/api/newsletters?${params}`);
      if (!response.ok) throw new Error("Failed to fetch newsletters");
      return response.json();
    },
  });

  const { data: preferences = [] } = useQuery({
    queryKey: ["preferences"],
    queryFn: async () => {
      const response = await fetch("/api/preferences");
      if (!response.ok) throw new Error("Failed to fetch preferences");
      return response.json();
    },
  });

  const categoryStats = preferences.map(pref => ({
    ...pref,
    count: newsletters.filter(n => n.category === pref.name).length
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Browse by Categories
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore newsletters organized by topics and interests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {categoryStats.map((category) => (
            <div 
              key={category.id}
              className={`bg-white rounded-lg shadow-md p-6 cursor-pointer transition-all hover:shadow-lg ${
                selectedCategory === category.name ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setSelectedCategory(
                selectedCategory === category.name ? null : category.name
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">
                  {category.name}
                </h3>
                <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded">
                  {category.count} newsletters
                </span>
              </div>
              <p className="text-gray-600 mb-4">{category.description}</p>
              <Button 
                variant={selectedCategory === category.name ? "default" : "outline"}
                className="w-full"
              >
                {selectedCategory === category.name ? "Selected" : "View Newsletters"}
              </Button>
            </div>
          ))}
        </div>

        {selectedCategory && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {selectedCategory} Newsletters
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newsletters
                .filter(newsletter => newsletter.category === selectedCategory)
                .map((newsletter) => (
                  <div key={newsletter.id} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {newsletter.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">{newsletter.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-yellow-500">
                          {"★".repeat(Math.floor(newsletter.rating))}
                        </span>
                        <span className="text-sm text-gray-500">
                          ({newsletter.reviewCount} reviews)
                        </span>
                      </div>
                      <Link href={`/newsletter/${newsletter.id}`}>
                        <Button size="sm">View Details</Button>
                      </Link>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
}