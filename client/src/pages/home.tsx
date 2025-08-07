import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import PreferenceSelection from "@/components/preference-selection";
import NewsletterRecommendations from "@/components/newsletter-recommendations";
import ReviewsSection from "@/components/reviews-section";
import TestimonialsSection from "@/components/testimonials-section";
import EmailPreview from "@/components/email-preview";
import Footer from "@/components/footer";
import { useState } from "react";

export default function Home() {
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
      <HeroSection />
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
      <ReviewsSection />
      <TestimonialsSection />
      <EmailPreview />
      <Footer />
    </div>
  );
}
