# Parcel Buddy Backend API

A NestJS backend application for a parcel delivery platform that connects senders with receivers.

## Features

- 🔐 User Registration & Authentication
- 📦 Request Management (Create, Read, Update)
- ⭐ User Rating System
- 📧 Email Notifications (Nodemailer)
- 🗄️ PostgreSQL Database with TypeORM

## Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Validation**: class-validator
- **Password Hashing**: bcrypt
- **Email**: Nodemailer

## Prerequisites

- Node.js (v18+)
- PostgreSQL (or Docker)
- npm or yarn

## Installation

\`\`\`bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Start the development server
npm run start:dev
\`\`\`

## Environment Variables

Create a \`.env\` file in the root directory:

\`\`\`env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=parcelbuddy
PORT=3000
\`\`\`

## Database Setup with Docker

\`\`\`bash
# Run PostgreSQL in Docker
docker run --name parcelbuddy-postgres \\
  -e POSTGRES_PASSWORD=yourpassword \\
  -e POSTGRES_DB=parcelbuddy \\
  -p 5432:5432 \\
  -d postgres:16

# Access PostgreSQL
docker exec -it parcelbuddy-postgres psql -U postgres -d parcelbuddy
\`\`\`

## API Endpoints

### Users
- \`POST /users/register\` - Register a new user
  \`\`\`json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  \`\`\`
- \`POST /users/login\` - User login
- \`GET /users/:id\` - Get user by ID

### Requests
- \`POST /requests\` - Create a delivery request
  \`\`\`json
  {
    "senderId": 1,
    "receiverId": 2,
    "senderName": "John Doe",
    "receiverName": "Jane Smith",
    "parcelDetails": "Electronics package"
  }
  \`\`\`
- \`GET /requests\` - Get all requests
- \`GET /requests/user/:userId\` - Get requests for a specific user
- \`PATCH /requests/:id/status\` - Update request status
  \`\`\`json
  {
    "status": "accepted"
  }
  \`\`\`

### Ratings
- \`POST /ratings/:raterId\` - Create a rating
  \`\`\`json
  {
    "ratedUserId": 2,
    "rating": 5,
    "comment": "Great delivery service!"
  }
  \`\`\`
- \`GET /ratings/average/:userId\` - Get average rating for user
- \`GET /ratings/user/:userId\` - Get all ratings for user

## Development

\`\`\`bash
# Development mode
npm run start:dev

# Production build
npm run build
npm run start:prod

# Run tests
npm run test

# Lint code
npm run lint

# Format code
npm run format
\`\`\`

## Project Structure

\`\`\`
src/
├── controllers/        # Request handlers
│   ├── user.controller.ts
│   ├── request.controller.ts
│   └── ratings.controller.ts
├── service/           # Business logic
│   ├── user.service.ts
│   ├── request.service.ts
│   └── ratings.service.ts
├── users/            # User module
│   ├── user.entity.ts
│   └── dto/
├── request/          # Request module
│   ├── request.entity.ts
│   └── dto/
├── ratings/          # Ratings module
│   ├── rating.entity.ts
│   └── dto/
├── app.module.ts     # Main application module
└── main.ts           # Application entry point
\`\`\`

## Testing API with cURL

\`\`\`bash
# Register a user
curl -X POST http://localhost:3000/users/register \\
  -H "Content-Type: application/json" \\
  -d '{"email": "test@example.com", "password": "password123"}'

# Create a request
curl -X POST http://localhost:3000/requests \\
  -H "Content-Type: application/json" \\
  -d '{
    "senderId": 1,
    "receiverId": 2,
    "senderName": "John",
    "receiverName": "Jane",
    "parcelDetails": "Package"
  }'

# Get all requests
curl http://localhost:3000/requests

# Rate a user
curl -X POST http://localhost:3000/ratings/1 \\
  -H "Content-Type: application/json" \\
  -d '{"ratedUserId": 2, "rating": 5, "comment": "Excellent!"}'
\`\`\`

## License

UNLICENSED
