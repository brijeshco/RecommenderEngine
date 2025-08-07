import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function EmailPreview() {
  const [selectedFrequency, setSelectedFrequency] = useState("weekly");

  const frequencyOptions = [
    { value: "weekly", label: "Weekly", description: "Every Monday", icon: "fas fa-calendar-week" },
    { value: "biweekly", label: "Bi-weekly", description: "Every other Monday", icon: "fas fa-calendar-alt" },
    { value: "monthly", label: "Monthly", description: "First Monday of month", icon: "fas fa-calendar" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            <i className="fas fa-paper-plane mr-3 text-secondary"></i>
            Email Newsletter Integration
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how your personalized recommendations will look in your inbox every week.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Email Preview */}
          <div className="bg-gray-100 rounded-2xl p-8 shadow-xl">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Email Header */}
              <div className="bg-primary text-white p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-envelope-open-text text-2xl"></i>
                    <span className="text-xl font-bold">DiscoverMail Weekly</span>
                  </div>
                  <span className="text-blue-200 text-sm">March 15, 2024</span>
                </div>
                <p className="mt-2 text-blue-100">Your personalized newsletter recommendations</p>
              </div>

              {/* Email Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Hi Sarah! 👋</h3>
                <p className="text-gray-600 mb-6">
                  Based on your interests in <span className="font-medium text-secondary">Design</span> and{" "}
                  <span className="font-medium text-accent">Lifestyle</span>, here are this week's top recommendations:
                </p>

                {/* Newsletter Recommendations in Email */}
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center text-white font-bold">
                        DW
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">Design Weekly</h4>
                        <p className="text-sm text-gray-600 mb-2">Latest design trends and tools for creators</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1 text-yellow-400 text-sm">
                            <i className="fas fa-star"></i>
                            <span className="text-gray-600">4.9 • 50K subscribers</span>
                          </div>
                          <button className="text-primary hover:underline text-sm font-medium">
                            Subscribe →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-lg flex items-center justify-center text-white font-bold">
                        WW
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">Wanderlust Weekly</h4>
                        <p className="text-sm text-gray-600 mb-2">Travel tips and hidden gems worldwide</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1 text-yellow-400 text-sm">
                            <i className="fas fa-star"></i>
                            <span className="text-gray-600">4.7 • 32K subscribers</span>
                          </div>
                          <button className="text-primary hover:underline text-sm font-medium">
                            Subscribe →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                  <Button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    View All Recommendations
                  </Button>
                </div>
              </div>

              {/* Email Footer */}
              <div className="bg-gray-50 p-4 text-center text-sm text-gray-600">
                <p>You're receiving this because you subscribed to DiscoverMail recommendations.</p>
                <div className="mt-2 space-x-4">
                  <a href="#" className="text-primary hover:underline">Update Preferences</a>
                  <a href="#" className="text-gray-500 hover:underline">Unsubscribe</a>
                </div>
              </div>
            </div>
          </div>

          {/* Email Frequency Options */}
          <div className="mt-8 bg-gray-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">Choose Your Email Frequency</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {frequencyOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSelectedFrequency(option.value)}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    selectedFrequency === option.value
                      ? "bg-white border-primary hover:bg-blue-50"
                      : "bg-white border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <i className={`${option.icon} ${
                    selectedFrequency === option.value ? "text-primary" : "text-gray-400"
                  } text-xl mb-2`}></i>
                  <p className="font-medium text-gray-900">{option.label}</p>
                  <p className="text-sm text-gray-600">{option.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
