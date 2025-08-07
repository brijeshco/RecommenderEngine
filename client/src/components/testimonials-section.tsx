import { useQuery } from "@tanstack/react-query";
import { Testimonial } from "@shared/schema";

export default function TestimonialsSection() {
  const { data: testimonials = [], isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <i
        key={i}
        className={`fas fa-star ${i < rating ? "text-yellow-300" : "text-gray-400"}`}
      ></i>
    ));
  };

  const stats = {
    totalUsers: "50,000+",
    newslettersListed: "2,500+",
    reviewsSubmitted: "15,000+",
    satisfactionRate: "98%",
  };

  if (isLoading) {
    return (
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by Thousands of Newsletter Enthusiasts
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Join our growing community of readers who have discovered their perfect newsletters through our platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 animate-pulse">
                <div className="flex items-center mb-4 space-x-1">
                  {[...Array(5)].map((_, j) => (
                    <div key={j} className="w-4 h-4 bg-white/20 rounded"></div>
                  ))}
                </div>
                <div className="space-y-2 mb-6">
                  <div className="h-4 bg-white/20 rounded"></div>
                  <div className="h-4 bg-white/20 rounded w-3/4"></div>
                  <div className="h-4 bg-white/20 rounded w-1/2"></div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full"></div>
                  <div>
                    <div className="w-24 h-4 bg-white/20 rounded mb-1"></div>
                    <div className="w-32 h-3 bg-white/20 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by Thousands of Newsletter Enthusiasts
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Join our growing community of readers who have discovered their perfect newsletters through our platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial) => {
            const initials = testimonial.author
              .split(' ')
              .map(name => name[0])
              .join('')
              .toUpperCase()
              .slice(0, 2);

            const gradients = [
              "from-yellow-400 to-orange-400",
              "from-green-400 to-teal-400",
              "from-purple-400 to-pink-400",
            ];

            return (
              <div key={testimonial.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="flex items-center mb-4">
                  <div className="flex items-center space-x-1 text-yellow-300">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>

                <blockquote className="text-lg leading-relaxed mb-6">
                  {testimonial.content}
                </blockquote>

                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 bg-gradient-to-r ${
                    gradients[testimonial.author.length % gradients.length]
                  } rounded-full flex items-center justify-center text-white font-bold text-lg`}>
                    {initials}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-blue-200 text-sm">{testimonial.title}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">{stats.totalUsers}</div>
            <div className="text-blue-200">Active Users</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">{stats.newslettersListed}</div>
            <div className="text-blue-200">Newsletters Listed</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">{stats.reviewsSubmitted}</div>
            <div className="text-blue-200">Reviews Submitted</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">{stats.satisfactionRate}</div>
            <div className="text-blue-200">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
