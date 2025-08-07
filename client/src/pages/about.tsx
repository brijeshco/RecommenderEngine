import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";

export default function About() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            About DiscoverMail
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to help you discover the perfect newsletters that match your interests, 
            backed by authentic reviews from our community.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                In a world overflowing with information, finding quality newsletters that truly match your 
                interests can be overwhelming. DiscoverMail was created to solve this problem by providing 
                personalized recommendations based on your preferences and authentic community reviews.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We believe that great content deserves to be discovered, and readers deserve to find 
                newsletters that genuinely add value to their lives.
              </p>
            </div>
            <div className="text-center">
              <i className="fas fa-bullseye text-6xl text-blue-600 mb-4"></i>
              <h3 className="text-xl font-semibold text-gray-900">Precision Matching</h3>
              <p className="text-gray-600">AI-powered recommendations tailored to your interests</p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <i className="fas fa-user-friends text-4xl text-blue-600 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Community Driven</h3>
            <p className="text-gray-600">
              Real reviews from real subscribers help you make informed decisions about which newsletters to follow.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <i className="fas fa-brain text-4xl text-blue-600 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Smart Recommendations</h3>
            <p className="text-gray-600">
              Our algorithm learns from your preferences and behavior to suggest newsletters you'll actually enjoy.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <i className="fas fa-shield-alt text-4xl text-blue-600 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Assured</h3>
            <p className="text-gray-600">
              We carefully curate our newsletter database to ensure you only discover high-quality, valuable content.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-8 text-white mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">DiscoverMail by the Numbers</h2>
            <p className="text-blue-100">Growing every day with our amazing community</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-blue-100">Newsletters Curated</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-blue-100">Happy Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">25K+</div>
              <div className="text-blue-100">Reviews Written</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-blue-100">Satisfaction Rate</div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're a passionate team of newsletter enthusiasts, developers, and content curators 
              dedicated to helping you discover amazing content.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-user text-2xl text-gray-600"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Sarah Johnson</h3>
              <p className="text-blue-600 mb-2">Founder & CEO</p>
              <p className="text-gray-600 text-sm">Newsletter enthusiast with 10+ years in content curation</p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-user text-2xl text-gray-600"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Mike Chen</h3>
              <p className="text-blue-600 mb-2">CTO</p>
              <p className="text-gray-600 text-sm">AI/ML expert focused on recommendation algorithms</p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <i className="fas fa-user text-2xl text-gray-600"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Emily Rodriguez</h3>
              <p className="text-blue-600 mb-2">Head of Community</p>
              <p className="text-gray-600 text-sm">Building relationships with newsletter creators and readers</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Discover Your Next Favorite Newsletter?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of readers who have already found their perfect newsletters through DiscoverMail.
          </p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
            Start Discovering
          </Button>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}