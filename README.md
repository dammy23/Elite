# Elite 247 IT Consultancy - Full-Stack CMS Platform

A complete full-stack IT consultancy website with admin-managed content system built with React, Node.js, Express, MongoDB, and Mongoose.

## 🏗️ Project Structure

``` 
Elite247/
├── website/          # Public-facing React website
├── panel/            # Admin dashboard React app
├── server/           # Node.js Express API backend
│   ├── models/       # Mongoose models
│   ├── controllers/  # Route controllers
│   ├── routes/       # API routes
│   ├── middleware/   # Auth, validation, upload
│   └── config/       # Database configuration
├── profile.txt       # Company profile content
└── README.md         # This file
```

## 🚀 Features

### Backend (Node.js + Express + MongoDB)
- ✅ RESTful API architecture
- ✅ JWT authentication
- ✅ Full CRUD operations for all content types
- ✅ File upload support (images, documents)
- ✅ Rate limiting and input validation
- ✅ MongoDB with Mongoose ODM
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
- MongoDB (v5.0 or higher) - See [MONGODB_SETUP.md](MONGODB_SETUP.md)

## 🛠️ Installation

### 1. Install MongoDB

See [MONGODB_SETUP.md](MONGODB_SETUP.md) for detailed installation instructions.

**Quick options:**
- **Local**: Install MongoDB Community Server
- **Cloud**: Use MongoDB Atlas (free tier available)

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all workspace dependencies
npm run install:all
```

### 3. Environment Configuration

Copy `.env.example` to `.env` and update:

```env
MONGODB_URI="mongodb://localhost:27017/elite_consultancy"
# Or for MongoDB Atlas:
# MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/elite_consultancy"

JWT_SECRET="your_secure_secret_key_here"
PORT=4000
```

### 4. Seed Initial Data

```bash
npm run seed
```

This will create:
- Admin user (admin@elite247.com / admin123)
- Sample pages, services, bootcamps
- Blog categories and sample post
- Team members and testimonials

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
├── config/           # Configuration
│   └── database.js   # MongoDB connection
├── models/           # Mongoose models
│   ├── User.js
│   ├── Page.js
│   ├── Service.js
│   ├── Bootcamp.js
│   ├── BlogPost.js
│   ├── BlogCategory.js
│   ├── TeamMember.js
│   ├── Testimonial.js
│   ├── ContactSubmission.js
│   └── BootcampApplication.js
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
├── uploads/          # Uploaded files
├── index.js          # Server entry point
└── seed-mongodb.js   # Database seeder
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

## 📦 Database Schema (MongoDB Collections)

- **users** - Admin accounts (email, password, name, role)
- **pages** - CMS pages (title, slug, content, published)
- **services** - IT consulting services (title, descriptions, technologies, benefits)
- **bootcamps** - Training programs (title, duration, level, price, curriculum)
- **blogposts** - Blog articles (with author and categories references)
- **blogcategories** - Blog categories (name, slug, description)
- **teammembers** - Team member profiles (name, position, bio, socials)
- **testimonials** - Client testimonials (name, company, content, rating)
- **contactsubmissions** - Contact form entries (name, email, message, status)
- **bootcampapplications** - Bootcamp applications (with bootcamp reference)

## 🚢 Deployment

### Backend (Node.js + MongoDB)
**Option 1: Railway/Render/Heroku**
- Connect GitHub repository
- Set environment variables (MONGODB_URI, JWT_SECRET)
- Deploy automatically

**Option 2: VPS (DigitalOcean, Linode, AWS EC2)**
- Install Node.js and MongoDB
- Clone repository
- Set up environment variables
- Use PM2 for process management
- Configure nginx as reverse proxy

### Database Options
**Local Development:**
- MongoDB Community Server (localhost)

**Production:**
- **MongoDB Atlas** (Recommended - Free tier available)
  - Fully managed, automated backups
  - Global clusters, excellent performance
  - Easy setup and scaling
  
- **Self-hosted MongoDB**
  - Install on VPS
  - Configure replica sets for HA
  - Set up backups and monitoring

### Frontend (React)
- Build: `npm run build` (in website and panel folders)
- Deploy to Vercel, Netlify, or static hosting
- Update API base URL in frontend .env files to production backend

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
