import { useState } from "react";
import Header from "@/components/header";
import NewsletterRecommendations from "@/components/newsletter-recommendations";
import PreferenceSelection from "@/components/preference-selection";
import Footer from "@/components/footer";

export default function Discover() {
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("most_popular");

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Discover Your Perfect Newsletters
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find personalized newsletter recommendations based on your interests and preferences.
          </p>
        </div>

        <PreferenceSelection 
          selectedPreferences={selectedPreferences}
          onPreferencesChange={setSelectedPreferences}
        />
        
        <NewsletterRecommendations 
          selectedPreferences={selectedPreferences}
          searchQuery={searchQuery}
          categoryFilter={categoryFilter}
          sortBy={sortBy}
          onCategoryChange={setCategoryFilter}
          onSortChange={setSortBy}
        />
      </div>
      
      <Footer />
    </div>
  );
}