# 🚀 Quick Start Guide - Elite 247 IT Consultancy Platform

Get the complete IT consultancy website with admin CMS up and running in 5 minutes!

## 📋 Prerequisites

- Node.js (v16+)
- MongoDB (see [MONGODB_SETUP.md](MONGODB_SETUP.md))

**Quick MongoDB Install:**
- **Windows**: Download from https://www.mongodb.com/try/download/community
- **Mac**: `brew install mongodb-community && brew services start mongodb-community`
- **Cloud**: Use MongoDB Atlas (free tier) - https://www.mongodb.com/cloud/atlas

## ⚡ Installation (One Command)

```bash
# Clone and install everything
git clone <your-repo>
cd Elite247
npm install && npm run install:all
```

## 🗄️ Database Setup

```bash
# 1. Ensure MongoDB is running
# Windows: Check Services app for "MongoDB" service
# Mac/Linux: sudo systemctl status mongod

# 2. Update .env file
# Copy .env.example to .env and set:
MONGODB_URI=mongodb://localhost:27017/elite_consultancy

# 3. Seed with initial data
npm run seed
```

**Default Admin Login:**
- Email: `admin@elite247.com`
- Password: `admin123`

## 🎯 Start Development

**Option 1: All Services Together**
```bash
npm run start:all
```

**Option 2: Individual Services**
```bash
# Terminal 1 - Backend API
npm run start:server

# Terminal 2 - Public Website
npm run start:website

# Terminal 3 - Admin Panel
npm run start:panel
```

## 🌐 Access the Applications

- **Backend API**: http://localhost:4000
- **Public Website**: http://localhost:3001 (or Vite's assigned port)
- **Admin Panel**: http://localhost:3000

## 📋 What's Included Out of the Box?

### ✅ Content Already Seeded
- 3 Pages (Home, About, Mission & Vision)
- 4 IT Consulting Services
- 3 Bootcamp Programs
- 5 Blog Categories
- 1 Sample Blog Post
- 3 Team Members
- 2 Testimonials
- 1 Admin User

### ✅ Working Features
- Complete REST API
- JWT Authentication
- File Upload System
- Contact Form Handling
- Bootcamp Application System
- Blog Management
- Rate Limiting
- Security (CORS, Helmet, Bcrypt)

## 🛠️ Next Steps

1. **Login to Admin Panel**
   - Go to http://localhost:3000
   - Login with default credentials
   - **Change password immediately!**

2. **Customize Content**
   - Edit pages, services, bootcamps
   - Add more blog posts
   - Upload team member photos
   - Manage testimonials

3. **Update Branding**
   - Replace logos in `/website/public/assets/img`
   - Update colors in theme files
   - Customize company information

4. **Connect Frontend to Backend**
   - Already set up! Just create `.env` files:
   
   **website/.env**
   ```env
   VITE_API_URL=http://localhost:4000/api
   ```
   
   **panel/.env**
   ```env
   REACT_APP_API_URL=http://localhost:4000/api
   ```

5. **Configure Email**
   - Update EMAIL_* variables in `.env`
   - Test contact form notifications

## 🧪 Test the API

```bash
# Get all services
curl http://localhost:4000/api/services

# Login as admin
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@elite247.com","password":"admin123"}'

# Submit contact form
curl -X POST http://localhost:4000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","message":"Hello!"}'
```

## 📚 Documentation

- **[README.md](./README.md)** - Complete project documentation
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deploy guide
- **[DATABASE_SETUP.md](./DATABASE_SETUP.md)** - MySQL configuration
- **[website/API_SETUP.md](./website/API_SETUP.md)** - Frontend API setup
- **[panel/API_SETUP.md](./panel/API_SETUP.md)** - Admin API setup

## 🆘 Common Issues

### Port already in use
```bash
# Windows PowerShell
$process = Get-NetTCPConnection -LocalPort 4000 | Select -ExpandProperty OwningProcess
Stop-Process -Id $process -Force
```

### Prisma client not generated
```bash
npm run prisma:generate
```install

### Database connection error
- Using SQLite (default): Should work automatically
- Using MySQL: Check ELITE_DATABASE_URL in `.env`

### Module not found
```bash
# Reinstall dependencies
npm run install:all
```

## 🎨 Design System

**Primary Color**: `#0c094d` (Deep Blue)  
**Secondary**: White  
**Theme**: Modern, professional, tech-focused

## 📦 Tech Stack

- **Frontend**: React, Vite, TailwindCSS
- **Admin**: React, Material Dashboard
- **Backend**: Node.js, Express
- **Database**: Prisma ORM + SQLite/MySQL
- **Auth**: JWT + Bcrypt
- **File Upload**: Multer

## ✨ Features Roadmap

- [x] Backend API with full CRUD
- [x] Admin authentication
- [x] Content management
- [x] File uploads
- [x] Form submissions
- [ ] Frontend integration
- [ ] Rich text editor
- [ ] Email notifications
- [ ] SEO optimization
- [ ] Image optimization
- [ ] Analytics integration

## 💡 Pro Tips

1. **Development Mode** - Auto-reload on changes:
   ```bash
   npm run start:all
   ```

2. **View Database** - Use Prisma Studio:
   ```bash
   npm run prisma:studio
   ```

3. **API Documentation** - Visit http://localhost:4000 for endpoints list

4. **Reset Database** - Fresh start:
   ```bash
   rm prisma/dev.db
   npm run prisma:migrate
   node server/seed-simple.js
   ```

## 🚀 Ready to Deploy?

Check out [DEPLOYMENT.md](./DEPLOYMENT.md) for:
- Render.com deployment (Backend)
- Vercel deployment (Frontend)
- Database options
- Environment variables
- CI/CD setup

---

**Need Help?**
- Check documentation in `/docs`
- Review API endpoints at http://localhost:4000
- Open an issue on GitHub

**Happy Coding! 🎉**
