import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Preference } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

interface PreferenceSelectionProps {
  selectedPreferences: string[];
  onPreferencesChange: (preferences: string[]) => void;
}

export default function PreferenceSelection({ 
  selectedPreferences, 
  onPreferencesChange 
}: PreferenceSelectionProps) {
  const { toast } = useToast();

  const { data: preferences = [], isLoading } = useQuery<Preference[]>({
    queryKey: ["/api/preferences"],
  });

  const togglePreference = (category: string) => {
    const newPreferences = selectedPreferences.includes(category)
      ? selectedPreferences.filter(p => p !== category)
      : [...selectedPreferences, category];
    
    onPreferencesChange(newPreferences);
  };

  const savePreferences = () => {
    if (selectedPreferences.length === 0) {
      toast({
        title: "No preferences selected",
        description: "Please select at least one preference to get personalized recommendations.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Preferences saved!",
      description: `Selected ${selectedPreferences.length} categories for personalized recommendations.`,
    });
  };

  if (isLoading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tell Us What You Love
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Select your interests to get personalized newsletter recommendations tailored just for you.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="p-6 bg-gray-100 rounded-xl animate-pulse">
                <div className="text-center">
                  <div className="w-8 h-8 bg-gray-300 rounded mb-3 mx-auto"></div>
                  <div className="h-4 bg-gray-300 rounded mb-1"></div>
                  <div className="h-3 bg-gray-300 rounded w-3/4 mx-auto"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tell Us What You Love
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select your interests to get personalized newsletter recommendations tailored just for you.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {preferences.map((preference) => {
            const isSelected = selectedPreferences.includes(preference.category);
            
            return (
              <button
                key={preference.id}
                onClick={() => togglePreference(preference.category)}
                className={`group p-6 rounded-xl transition-all duration-200 border-2 ${
                  isSelected
                    ? "bg-primary text-white border-primary"
                    : "bg-gray-50 hover:bg-primary hover:text-white border-transparent hover:border-primary"
                }`}
              >
                <div className="text-center">
                  <i className={`${preference.icon} text-3xl mb-3 ${
                    isSelected ? "text-white" : "text-primary group-hover:text-white"
                  }`}></i>
                  <h3 className={`font-semibold ${
                    isSelected ? "text-white" : "text-gray-900 group-hover:text-white"
                  }`}>
                    {preference.name}
                  </h3>
                  <p className={`text-sm mt-1 ${
                    isSelected ? "text-white/80" : "text-gray-600 group-hover:text-white/80"
                  }`}>
                    {preference.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Button 
            onClick={savePreferences}
            className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            <i className="fas fa-check mr-2"></i>
            Save My Preferences
          </Button>
        </div>
      </div>
    </section>
  );
}
