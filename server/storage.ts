import { 
  type Newsletter, 
  type InsertNewsletter,
  type Preference,
  type InsertPreference,
  type Review,
  type InsertReview,
  type Testimonial,
  type InsertTestimonial,
  type Subscription,
  type InsertSubscription
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Newsletters
  getNewsletters(): Promise<Newsletter[]>;
  getNewsletterById(id: string): Promise<Newsletter | undefined>;
  getNewslettersByCategory(category: string): Promise<Newsletter[]>;
  searchNewsletters(query: string): Promise<Newsletter[]>;
  createNewsletter(newsletter: InsertNewsletter): Promise<Newsletter>;
  
  // Preferences
  getPreferences(): Promise<Preference[]>;
  createPreference(preference: InsertPreference): Promise<Preference>;
  
  // Reviews
  getReviewsByNewsletterId(newsletterId: string): Promise<Review[]>;
  getAllReviews(): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  
  // Testimonials
  getTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  
  // Subscriptions
  createSubscription(subscription: InsertSubscription): Promise<Subscription>;
  getSubscriptionByEmail(email: string): Promise<Subscription | undefined>;
}

export class MemStorage implements IStorage {
  private newsletters: Map<string, Newsletter>;
  private preferences: Map<string, Preference>;
  private reviews: Map<string, Review>;
  private testimonials: Map<string, Testimonial>;
  private subscriptions: Map<string, Subscription>;

  constructor() {
    this.newsletters = new Map();
    this.preferences = new Map();
    this.reviews = new Map();
    this.testimonials = new Map();
    this.subscriptions = new Map();
    
    this.seedData();
  }

  private seedData() {
    // Seed preferences
    const preferencesData = [
      { name: "Technology", description: "Dev & Startups", icon: "fas fa-laptop-code", category: "technology" },
      { name: "Business", description: "Finance & Growth", icon: "fas fa-chart-line", category: "business" },
      { name: "Design", description: "UI/UX & Creative", icon: "fas fa-palette", category: "design" },
      { name: "Health", description: "Wellness & Fitness", icon: "fas fa-heart", category: "health" },
      { name: "Education", description: "Learning & Skills", icon: "fas fa-graduation-cap", category: "education" },
      { name: "Lifestyle", description: "Travel & Culture", icon: "fas fa-seedling", category: "lifestyle" },
      { name: "News", description: "Politics & World", icon: "fas fa-newspaper", category: "news" },
      { name: "Gaming", description: "Reviews & News", icon: "fas fa-gamepad", category: "gaming" },
    ];

    preferencesData.forEach(pref => {
      const id = randomUUID();
      this.preferences.set(id, { ...pref, id });
    });

    // Seed newsletters
    const newslettersData = [
      {
        title: "Design Weekly",
        description: "The best design trends, tools, and inspiration delivered every Tuesday. Trusted by 50K+ designers worldwide.",
        author: "Sarah Chen",
        frequency: "Weekly",
        category: "design",
        subscriberCount: 50200,
        rating: 4.9,
        reviewCount: 1247,
        imageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        websiteUrl: "https://designweekly.com"
      },
      {
        title: "Wanderlust Weekly",
        description: "Discover hidden gems, travel tips, and cultural insights from around the world. Perfect for digital nomads and travel enthusiasts.",
        author: "Marcus Rivera",
        frequency: "Weekly",
        category: "lifestyle",
        subscriberCount: 32800,
        rating: 4.7,
        reviewCount: 892,
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        websiteUrl: "https://wanderlustweekly.com"
      },
      {
        title: "Startup Insider",
        description: "Inside stories from successful startups, funding news, and actionable growth strategies. Essential reading for entrepreneurs.",
        author: "Alex Kim",
        frequency: "Bi-weekly",
        category: "technology",
        subscriberCount: 78500,
        rating: 4.8,
        reviewCount: 2156,
        imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        websiteUrl: "https://startupinsider.com"
      },
      {
        title: "Wellness Weekly",
        description: "Evidence-based nutrition tips, workout routines, and mental health strategies for a balanced lifestyle.",
        author: "Dr. Maya Patel",
        frequency: "Weekly",
        category: "health",
        subscriberCount: 45300,
        rating: 4.9,
        reviewCount: 1567,
        imageUrl: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        websiteUrl: "https://wellnessweekly.com"
      },
      {
        title: "Financial Freedom",
        description: "Smart investing strategies, market insights, and personal finance tips to build long-term wealth.",
        author: "Robert Chen",
        frequency: "Bi-weekly",
        category: "business",
        subscriberCount: 62100,
        rating: 4.6,
        reviewCount: 1823,
        imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        websiteUrl: "https://financialfreedom.com"
      },
      {
        title: "Learning Digest",
        description: "Curated courses, skill-building resources, and educational insights to accelerate your personal growth.",
        author: "Emma Thompson",
        frequency: "Weekly",
        category: "education",
        subscriberCount: 38700,
        rating: 4.8,
        reviewCount: 1092,
        imageUrl: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=300",
        websiteUrl: "https://learningdigest.com"
      }
    ];

    newslettersData.forEach(newsletter => {
      const id = randomUUID();
      this.newsletters.set(id, { ...newsletter, id, createdAt: new Date() });
    });

    // Seed testimonials
    const testimonialsData = [
      {
        author: "Sarah Johnson",
        title: "Product Manager at TechCorp",
        content: "This platform revolutionized how I discover content. The personalization is spot-on, and I've found newsletters I never would have discovered otherwise.",
        rating: 5
      },
      {
        author: "David Martinez",
        title: "Freelance Developer",
        content: "Finally, a newsletter discovery platform that actually understands my interests. The quality of recommendations keeps getting better over time.",
        rating: 5
      },
      {
        author: "Lisa Wang",
        title: "Marketing Director",
        content: "The community reviews are incredibly helpful. I can trust the recommendations because they come from real users with similar interests to mine.",
        rating: 5
      }
    ];

    testimonialsData.forEach(testimonial => {
      const id = randomUUID();
      this.testimonials.set(id, { ...testimonial, id, createdAt: new Date() });
    });

    // Seed reviews
    const reviewsData = [
      {
        newsletterId: Array.from(this.newsletters.keys())[0],
        reviewerName: "Alex Thompson",
        rating: 5,
        content: "Design Weekly has completely transformed how I stay updated with design trends. The curated content is always high-quality and relevant to my work as a UX designer."
      },
      {
        newsletterId: Array.from(this.newsletters.keys())[0],
        reviewerName: "Maria Garcia",
        rating: 4,
        content: "Great newsletter with excellent design inspiration. Sometimes I wish it covered more about design tools and workflows, but overall very satisfied."
      },
      {
        newsletterId: Array.from(this.newsletters.keys())[1],
        reviewerName: "James Wilson",
        rating: 5,
        content: "As a digital nomad, Wanderlust Weekly is my go-to source for discovering new destinations. The hidden gems they feature are absolutely amazing!"
      },
      {
        newsletterId: Array.from(this.newsletters.keys())[2],
        reviewerName: "Sarah Kim",
        rating: 5,
        content: "Startup Insider provides incredible insights into the startup world. The growth strategies they share have helped me scale my own business."
      },
      {
        newsletterId: Array.from(this.newsletters.keys())[3],
        reviewerName: "Dr. Michael Brown",
        rating: 5,
        content: "Evidence-based content that I can trust. Dr. Maya's approach to wellness is both practical and scientifically sound."
      },
      {
        newsletterId: Array.from(this.newsletters.keys())[4],
        reviewerName: "Jennifer Lee",
        rating: 4,
        content: "Financial Freedom has helped me understand investing better. The market insights are particularly valuable for long-term planning."
      }
    ];

    reviewsData.forEach(review => {
      const id = randomUUID();
      this.reviews.set(id, { ...review, id, createdAt: new Date() });
    });
  }

  async getNewsletters(): Promise<Newsletter[]> {
    return Array.from(this.newsletters.values()).sort((a, b) => b.rating - a.rating);
  }

  async getNewsletterById(id: string): Promise<Newsletter | undefined> {
    return this.newsletters.get(id);
  }

  async getNewslettersByCategory(category: string): Promise<Newsletter[]> {
    return Array.from(this.newsletters.values())
      .filter(newsletter => newsletter.category === category)
      .sort((a, b) => b.rating - a.rating);
  }

  async searchNewsletters(query: string): Promise<Newsletter[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.newsletters.values())
      .filter(newsletter => 
        newsletter.title.toLowerCase().includes(lowercaseQuery) ||
        newsletter.description.toLowerCase().includes(lowercaseQuery) ||
        newsletter.author.toLowerCase().includes(lowercaseQuery) ||
        newsletter.category.toLowerCase().includes(lowercaseQuery)
      )
      .sort((a, b) => b.rating - a.rating);
  }

  async createNewsletter(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    const id = randomUUID();
    const newsletter: Newsletter = { ...insertNewsletter, id, createdAt: new Date() };
    this.newsletters.set(id, newsletter);
    return newsletter;
  }

  async getPreferences(): Promise<Preference[]> {
    return Array.from(this.preferences.values());
  }

  async createPreference(insertPreference: InsertPreference): Promise<Preference> {
    const id = randomUUID();
    const preference: Preference = { ...insertPreference, id };
    this.preferences.set(id, preference);
    return preference;
  }

  async getReviewsByNewsletterId(newsletterId: string): Promise<Review[]> {
    return Array.from(this.reviews.values())
      .filter(review => review.newsletterId === newsletterId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getAllReviews(): Promise<Review[]> {
    return Array.from(this.reviews.values())
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = { ...insertReview, id, createdAt: new Date() };
    this.reviews.set(id, review);
    
    // Update newsletter rating and review count
    const newsletter = this.newsletters.get(insertReview.newsletterId);
    if (newsletter) {
      const reviews = await this.getReviewsByNewsletterId(insertReview.newsletterId);
      const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
      newsletter.rating = Math.round(averageRating * 10) / 10;
      newsletter.reviewCount = reviews.length;
      this.newsletters.set(newsletter.id, newsletter);
    }
    
    return review;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values())
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = { ...insertTestimonial, id, createdAt: new Date() };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  async createSubscription(insertSubscription: InsertSubscription): Promise<Subscription> {
    const id = randomUUID();
    const subscription: Subscription = { ...insertSubscription, id, createdAt: new Date() };
    this.subscriptions.set(id, subscription);
    return subscription;
  }

  async getSubscriptionByEmail(email: string): Promise<Subscription | undefined> {
    return Array.from(this.subscriptions.values())
      .find(subscription => subscription.email === email);
  }
}

export const storage = new MemStorage();
