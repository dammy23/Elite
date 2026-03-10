# Elite 247 IT Consultancy - Full-Stack CMS Platform

A complete full-stack IT consultancy website with admin-managed content system built with React, Node.js, Express, Prisma, and SQLite/MySQL.

## 🏗️ Project Structure

``` 
Elite247/
├── website/          # Public-facing React website
├── panel/            # Admin dashboard React app
├── server/           # Node.js Express API backend
├── prisma/           # Database schema and migrations
├── profile.txt       # Company profile content
└── README.md         # This file
```

## 🚀 Features

### Backend (Node.js + Express + Prisma)
- ✅ RESTful API architecture
- ✅ JWT authentication
- ✅ Full CRUD operations for all content types
- ✅ File upload support (images, documents)
- ✅ Rate limiting and input validation
- ✅ SQLite database (easily switchable to MySQL)
- ✅ Seeded initial content from company profile

### Content Management
- ✅ Pages (Home, About, Mission, etc.)
- ✅ IT Consulting Services
- ✅ Bootcamp/Training Programs
- ✅ Blog with categories and tags
- ✅ Team members
- ✅ Testimonials
- ✅ Contact form submissions
- ✅ Bootcamp applications

### Security & Performance
- ✅ Password hashing with bcrypt
- ✅ JWT-based authentication
- ✅ Rate limiting for API and forms
- ✅ CORS and Helmet security
- ✅ Input validation

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MySQL (optional - using SQLite by default)

## 🛠️ Installation

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all workspace dependencies
npm run install:all
```

### 2. Database Setup

The project uses SQLite by default for quick setup. To use MySQL instead:

1. Install and start MySQL
2. Create database: `CREATE DATABASE elite247_cms;`
3. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "mysql"
     url      = env("DATABASE_URL")
   }
   ```
4. Update `.env`: `DATABASE_URL="mysql://user:password@localhost:3306/elite247_cms"`

### 3. Environment Configuration

Update `.env` with your settings:

```env
DATABASE_URL="file:./dev.db"  # or MySQL connection string
JWT_SECRET="your_secure_secret_key_here"
PORT=4000
```

### 4. Generate Prisma Client & Run Migrations

```bash
npm run prisma:generate
npm run prisma:migrate
```

### 5. Seed Initial Data

```bash
node server/seed-simple.js
```

**Default Admin Credentials:**
- Email: `admin@elite247.com`
- Password: `admin123`

## 🎯 Running the Application

### Start All Services

```bash
# Start both frontend apps and backend
npm run start:all
```

### Start Individual Services

```bash
# Backend API (http://localhost:4000)
npm run start:server

# Public Website (http://localhost:3001)
npm run start:website

# Admin Panel (http://localhost:3000)
npm run start:panel
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Create new admin (protected)
- `GET /api/auth/me` - Get current user (protected)

### Content Management
- `GET/POST/PUT/DELETE /api/pages` - Pages management
- `GET/POST/PUT/DELETE /api/services` - Services management
- `GET/POST/PUT/DELETE /api/bootcamps` - Bootcamps management
- `GET/POST/PUT/DELETE /api/blog` - Blog posts management
- `GET/POST /api/blog/categories/all` - Blog categories
- `GET/POST/PUT/DELETE /api/team` - Team members
- `GET/POST/PUT/DELETE /api/testimonials` - Testimonials

### Public Forms
- `POST /api/contact` - Contact form submission
- `POST /api/bootcamp-applications` - Bootcamp application

### File Upload
- `POST /api/upload/single` - Upload single file (protected)
- `POST /api/upload/multiple` - Upload multiple files (protected)

### Admin Views
- `GET /api/contact-submissions` - View contact submissions (protected)
- `GET /api/bootcamps/:id/applications` - View bootcamp applications (protected)

## 🎨 Design System

**Primary Color:** `#0c094d`  
**Secondary Color:** White  
**Typography:** Clean, professional, modern

## 📁 Backend Structure

```
server/
├── controllers/      # Business logic
│   ├── authController.js
│   ├── pageController.js
│   ├── serviceController.js
│   ├── bootcampController.js
│   ├── blogController.js
│   └── contentController.js
├── middleware/       # Express middleware
│   ├── auth.js
│   ├── validation.js
│   └── upload.js
├── routes/           # API routes
│   ├── auth.js
│   ├── pages.js
│   ├── services.js
│   ├── bootcamps.js
│   ├── blog.js
│   ├── content.js
│   └── upload.js
├── utils/            # Utilities
│   └── prisma.js
├── uploads/          # Uploaded files
├── index.js          # Server entry point
└── seed-simple.js    # Database seeder
```

## 🔐 Security

- JWT tokens with 7-day expiration
- Bcrypt password hashing
- Rate limiting (100 req/15min for API, 10 req/hour for forms)
- CORS and Helmet security headers
- Protected admin routes
- Input validation and sanitization

## 🧪 Testing the API

### Using cURL

```bash
# Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@elite247.com","password":"admin123"}'

# Get services
curl http://localhost:4000/api/services

# Create service (with auth)
curl -X POST http://localhost:4000/api/services \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"New Service","slug":"new-service","description":"Description"}'
```

## 📦 Database Schema

- **users** - Admin accounts
- **pages** - CMS pages
- **services** - IT consulting services
- **bootcamps** - Training programs
- **blogPost** - Blog articles
- **blogCategory** - Blog categories
- **teamMembers** - Team member profiles
- **testimonials** - Client testimonials
- **contactSubmissions** - Contact form entries
- **bootcampApplications** - Bootcamp applications

## 🚢 Deployment

### Backend (Node.js)
- Deploy to Heroku, Render, Railway, or VPS
- Set environment variables
- Run migrations: `npx prisma migrate deploy`
- Start server: `npm start`

### Frontend (React)
- Build: `npm run build`
- Deploy to Vercel, Netlify, or static hosting
- Update API base URL to production backend

### Database
- SQLite: Bundle with backend
- MySQL: Use managed service (PlanetScale, AWS RDS, etc.)

## 📝 TODO / Next Steps

- [ ] Connect website frontend to backend APIs
- [ ] Connect admin panel to backend APIs
- [ ] Implement rich text editor for blog
- [ ] Add email notifications (nodemailer)
- [ ] Add image optimization
- [ ] Implement SEO features (meta tags, sitemap)
- [ ] Add analytics integration
- [ ] Implement caching (Redis)
- [ ] Add unit and integration tests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to the branch
5. Open a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues and questions:
- Email: admin@elite247.com
- Create an issue in the repository

---

**Built with ❤️ for Elite 247 IT Consultancy Team**
