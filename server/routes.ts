import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { insertReviewSchema, insertSubscriptionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all newsletters
  app.get("/api/newsletters", async (req, res) => {
    try {
      const { category, search, sort } = req.query;
      
      let newsletters;
      
      if (search) {
        newsletters = await storage.searchNewsletters(search as string);
      } else if (category && category !== "all") {
        newsletters = await storage.getNewslettersByCategory(category as string);
      } else {
        newsletters = await storage.getNewsletters();
      }
      
      // Apply sorting
      if (sort === "newest") {
        newsletters.sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
      } else if (sort === "most_reviewed") {
        newsletters.sort((a, b) => b.reviewCount - a.reviewCount);
      } else if (sort === "highest_rated") {
        newsletters.sort((a, b) => b.rating - a.rating);
      }
      
      res.json(newsletters);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch newsletters" });
    }
  });

  // Get newsletter by ID
  app.get("/api/newsletters/:id", async (req, res) => {
    try {
      const newsletter = await storage.getNewsletterById(req.params.id);
      if (!newsletter) {
        return res.status(404).json({ message: "Newsletter not found" });
      }
      res.json(newsletter);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch newsletter" });
    }
  });

  // Get personalized recommendations based on preferences
  app.post("/api/newsletters/recommendations", async (req, res) => {
    try {
      const { preferences } = req.body;
      
      if (!preferences || !Array.isArray(preferences)) {
        return res.status(400).json({ message: "Preferences array is required" });
      }
      
      let recommendations = await storage.getNewsletters();
      
      // Filter by preferences if provided
      if (preferences.length > 0) {
        recommendations = recommendations.filter(newsletter => 
          preferences.includes(newsletter.category)
        );
      }
      
      // Sort by rating and subscriber count
      recommendations.sort((a, b) => {
        const aScore = a.rating * 0.7 + (a.subscriberCount / 1000) * 0.3;
        const bScore = b.rating * 0.7 + (b.subscriberCount / 1000) * 0.3;
        return bScore - aScore;
      });
      
      res.json(recommendations);
    } catch (error) {
      res.status(500).json({ message: "Failed to get recommendations" });
    }
  });

  // Get all preferences
  app.get("/api/preferences", async (req, res) => {
    try {
      const preferences = await storage.getPreferences();
      res.json(preferences);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch preferences" });
    }
  });

  // Get reviews for a newsletter
  app.get("/api/newsletters/:id/reviews", async (req, res) => {
    try {
      const reviews = await storage.getReviewsByNewsletterId(req.params.id);
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  // Get all reviews
  app.get("/api/reviews", async (req, res) => {
    try {
      const reviews = await storage.getAllReviews();
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  // Create a review
  app.post("/api/reviews", async (req, res) => {
    try {
      const validatedData = insertReviewSchema.parse(req.body);
      const review = await storage.createReview(validatedData);
      res.status(201).json(review);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid review data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create review" });
    }
  });

  // Get all testimonials
  app.get("/api/testimonials", async (req, res) => {
    try {
      const testimonials = await storage.getTestimonials();
      res.json(testimonials);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch testimonials" });
    }
  });

  // Create subscription
  app.post("/api/subscribe", async (req, res) => {
    try {
      const validatedData = insertSubscriptionSchema.parse(req.body);
      
      // Check if email already exists
      const existingSubscription = await storage.getSubscriptionByEmail(validatedData.email);
      if (existingSubscription) {
        return res.status(400).json({ message: "Email already subscribed" });
      }
      
      const subscription = await storage.createSubscription(validatedData);
      res.status(201).json(subscription);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid subscription data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create subscription" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
