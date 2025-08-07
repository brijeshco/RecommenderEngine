import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function HeroSection() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const subscribeMutation = useMutation({
    mutationFn: async (email: string) => {
      return apiRequest("POST", "/api/subscribe", {
        email,
        preferences: [],
        frequency: "weekly"
      });
    },
    onSuccess: () => {
      toast({
        title: "Welcome to DiscoverMail!",
        description: "We'll send you personalized newsletter recommendations soon.",
      });
      setEmail("");
    },
    onError: (error: any) => {
      toast({
        title: "Subscription failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }
    subscribeMutation.mutate(email);
  };

  return (
    <section className="bg-gradient-to-br from-primary to-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Discover Newsletters That <span className="text-yellow-300">Match Your Interests</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">
            Get personalized recommendations based on your preferences. Join thousands who trust our curated newsletter discovery platform.
          </p>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-6">Start Your Discovery Journey</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                  disabled={subscribeMutation.isPending}
                />
                <Button
                  type="submit"
                  disabled={subscribeMutation.isPending}
                  className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors"
                >
                  {subscribeMutation.isPending ? "..." : "Get Started"}
                </Button>
              </div>
              <p className="text-sm text-blue-100">
                <i className="fas fa-shield-alt mr-2"></i>
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
            
            <div className="mt-8 pt-6 border-t border-white/20">
              <p className="text-sm text-blue-100 mb-4">Or explore our platform:</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/discover">
                  <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                    <i className="fas fa-compass mr-2"></i>Discover Newsletters
                  </Button>
                </Link>
                <Link href="/categories">
                  <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                    <i className="fas fa-th-large mr-2"></i>Browse Categories
                  </Button>
                </Link>
                <Link href="/reviews">
                  <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                    <i className="fas fa-star mr-2"></i>Read Reviews
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
