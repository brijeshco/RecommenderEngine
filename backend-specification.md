# Backend API Specification

## Overview

This is a comprehensive specification for the Newsletter Discovery Platform backend API. The backend is built with Express.js and TypeScript, providing a RESTful API for managing newsletters, reviews, preferences, testimonials, and subscriptions.

## Architecture

### Technology Stack
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL with Drizzle ORM
- **Validation**: Zod schemas
- **Storage**: In-memory storage (MemStorage) for development
- **Development**: Vite for hot reloading

### Project Structure
```
server/
├── index.ts          # Main application entry point
├── routes.ts         # API route definitions
├── storage.ts        # Data storage interface and implementation
└── vite.ts          # Development server configuration

shared/
└── schema.ts        # Database schemas and TypeScript types
```

## Data Models

### Newsletter
```typescript
{
  id: string;                    // UUID primary key
  title: string;                 // Newsletter title
  description: string;           // Newsletter description
  author: string;                // Author name
  frequency: string;             // Publishing frequency (e.g., "Weekly", "Bi-weekly")
  category: string;              // Category (e.g., "technology", "design")
  subscriberCount: number;       // Number of subscribers
  rating: number;                // Average rating (0-5)
  reviewCount: number;           // Total number of reviews
  imageUrl?: string;             // Optional cover image URL
  websiteUrl?: string;           // Optional website URL
  createdAt: Date;               // Creation timestamp
}
```

### Preference
```typescript
{
  id: string;                    // UUID primary key
  name: string;                  // Preference name (e.g., "Technology")
  description: string;           // Description (e.g., "Dev & Startups")
  icon: string;                  // FontAwesome icon class
  category: string;              // Category identifier
}
```

### Review
```typescript
{
  id: string;                    // UUID primary key
  newsletterId: string;          // Foreign key to newsletter
  reviewerName: string;          // Reviewer's name
  reviewerTitle?: string;        // Optional reviewer title/position
  rating: number;                // Rating (1-5)
  content: string;               // Review content
  createdAt: Date;               // Creation timestamp
}
```

### Testimonial
```typescript
{
  id: string;                    // UUID primary key
  author: string;                // Testimonial author
  title: string;                 // Author's title/position
  content: string;               // Testimonial content
  rating: number;                // Rating (default: 5)
  createdAt: Date;               // Creation timestamp
}
```

### Subscription
```typescript
{
  id: string;                    // UUID primary key
  email: string;                 // Subscriber email
  preferences: string[];         // Array of preferred categories
  frequency: string;             // Subscription frequency (default: "weekly")
  createdAt: Date;               // Creation timestamp
}
```

## API Endpoints

### Newsletters

#### GET /api/newsletters
**Description**: Retrieve all newsletters with optional filtering and sorting

**Query Parameters**:
- `category` (optional): Filter by category (e.g., "technology", "design")
- `search` (optional): Search newsletters by title, description, author, or category
- `sort` (optional): Sort order
  - `newest`: Sort by creation date (newest first)
  - `most_reviewed`: Sort by review count (highest first)
  - `highest_rated`: Sort by rating (highest first)
  - Default: Sort by rating (highest first)

**Response**: Array of Newsletter objects

**Example**:
```bash
GET /api/newsletters?category=technology&sort=newest
```

#### GET /api/newsletters/:id
**Description**: Retrieve a specific newsletter by ID

**Parameters**:
- `id`: Newsletter UUID

**Response**: Newsletter object or 404 if not found

**Example**:
```bash
GET /api/newsletters/123e4567-e89b-12d3-a456-426614174000
```

#### POST /api/newsletters/recommendations
**Description**: Get personalized newsletter recommendations based on user preferences

**Request Body**:
```json
{
  "preferences": ["technology", "design", "business"]
}
```

**Response**: Array of recommended Newsletter objects, sorted by a scoring algorithm that considers rating (70%) and subscriber count (30%)

### Preferences

#### GET /api/preferences
**Description**: Retrieve all available preference categories

**Response**: Array of Preference objects

**Example Response**:
```json
[
  {
    "id": "uuid",
    "name": "Technology",
    "description": "Dev & Startups",
    "icon": "fas fa-laptop-code",
    "category": "technology"
  }
]
```

### Reviews

#### GET /api/newsletters/:id/reviews
**Description**: Get all reviews for a specific newsletter

**Parameters**:
- `id`: Newsletter UUID

**Response**: Array of Review objects, sorted by creation date (newest first)

#### GET /api/reviews
**Description**: Get all reviews across all newsletters

**Response**: Array of Review objects, sorted by creation date (newest first)

#### POST /api/reviews
**Description**: Create a new review for a newsletter

**Request Body**:
```json
{
  "newsletterId": "uuid",
  "reviewerName": "John Doe",
  "reviewerTitle": "Product Manager", // optional
  "rating": 5,
  "content": "Excellent newsletter with great insights!"
}
```

**Response**: Created Review object (201 status)

**Side Effects**: 
- Updates the newsletter's average rating
- Increments the newsletter's review count

### Testimonials

#### GET /api/testimonials
**Description**: Retrieve all testimonials

**Response**: Array of Testimonial objects, sorted by creation date (newest first)

### Subscriptions

#### POST /api/subscribe
**Description**: Create a new subscription

**Request Body**:
```json
{
  "email": "user@example.com",
  "preferences": ["technology", "design"],
  "frequency": "weekly" // optional, defaults to "weekly"
}
```

**Response**: Created Subscription object (201 status)

**Validation**: 
- Checks if email already exists (returns 400 if duplicate)
- Validates request body against Zod schema

## Error Handling

### Standard Error Response Format
```json
{
  "message": "Error description"
}
```

### Common HTTP Status Codes
- `200`: Success
- `201`: Created (for POST requests)
- `400`: Bad Request (validation errors, duplicate email)
- `404`: Not Found (newsletter not found)
- `500`: Internal Server Error

### Validation Errors
For Zod validation failures, the response includes detailed error information:
```json
{
  "message": "Invalid review data",
  "errors": [
    {
      "path": ["rating"],
      "message": "Expected number, received string"
    }
  ]
}
```

## Storage Implementation

### Interface (IStorage)
The backend uses a storage interface that can be implemented with different backends:

```typescript
interface IStorage {
  // Newsletter operations
  getNewsletters(): Promise<Newsletter[]>;
  getNewsletterById(id: string): Promise<Newsletter | undefined>;
  getNewslettersByCategory(category: string): Promise<Newsletter[]>;
  searchNewsletters(query: string): Promise<Newsletter[]>;
  createNewsletter(newsletter: InsertNewsletter): Promise<Newsletter>;
  
  // Preference operations
  getPreferences(): Promise<Preference[]>;
  createPreference(preference: InsertPreference): Promise<Preference>;
  
  // Review operations
  getReviewsByNewsletterId(newsletterId: string): Promise<Review[]>;
  getAllReviews(): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  
  // Testimonial operations
  getTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  
  // Subscription operations
  createSubscription(subscription: InsertSubscription): Promise<Subscription>;
  getSubscriptionByEmail(email: string): Promise<Subscription | undefined>;
}
```

### Current Implementation (MemStorage)
- In-memory storage using JavaScript Maps
- Includes seed data for development
- Automatically generates UUIDs for new records
- Maintains referential integrity (e.g., updating newsletter ratings when reviews are added)

## Middleware

### Request Logging
- Logs all API requests with method, path, status code, and duration
- Includes response body for API routes (truncated if > 80 characters)
- Only logs routes starting with `/api`

### Body Parsing
- JSON body parsing with `express.json()`
- URL-encoded form parsing with `express.urlencoded({ extended: false })`

### Error Handling
- Global error handler that catches all unhandled errors
- Returns standardized error responses
- Logs errors for debugging

## Development Features

### Hot Reloading
- Vite integration for development mode
- Automatic server restart on file changes
- Static file serving for production builds

### Environment Configuration
- Configurable port via `PORT` environment variable (defaults to 5000)
- Development/production mode detection
- Serves both API and client from the same port

## Database Schema (PostgreSQL)

The application is designed to work with PostgreSQL using Drizzle ORM. The schema includes:

- **newsletters**: Main newsletter data with ratings and metadata
- **preferences**: User preference categories
- **reviews**: User reviews linked to newsletters
- **testimonials**: Platform testimonials
- **subscriptions**: User subscriptions with preferences

All tables use UUID primary keys and include appropriate foreign key relationships.

## Security Considerations

- Input validation using Zod schemas
- SQL injection prevention through ORM
- Error message sanitization
- No sensitive data exposure in error responses

## Performance Features

- Efficient in-memory storage for development
- Optimized sorting and filtering
- Minimal data transfer with focused endpoints
- Caching-friendly response structure

## Future Enhancements

The current implementation provides a solid foundation for:
- Database migration from in-memory to PostgreSQL
- Authentication and authorization
- Rate limiting
- Caching layers
- Search optimization
- Analytics and metrics
- Email notification system
- Admin panel endpoints