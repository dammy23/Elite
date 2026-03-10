# Deployment Guide - Elite 247 IT Consultancy Platform

This guide covers deploying the full-stack application to production.

## 🏗️ Architecture Overview

```
┌─────────────┐     ┌──────────────┐     ┌────────────┐
│   Website   │────▶│  Backend API │────▶│  Database  │
│  (Vercel)   │     │   (Render)   │     │  (SQLite/  │
└─────────────┘     └──────────────┘     │   MySQL)   │
                                         └────────────┘
┌─────────────┐            │
│ Admin Panel │────────────┘
│  (Vercel)   │
└─────────────┘
```

## 📦 Pre-Deploy Checklist

- [ ] Test all API endpoints locally
- [ ] Change default admin password
- [ ] Update JWT secret in production
- [ ] Configure email service (nodemailer)
- [ ] Set up database backups
- [ ] Enable HTTPS
- [ ] Configure CORS for production domains
- [ ] Set up error monitoring (Sentry)
- [ ] Configure CDN for uploads

---

## 🚀 Backend Deployment

### Option 1: Render.com (Recommended)

1. **Create Account** at [render.com](https://render.com)

2. **Create New Web Service**
   - Connect your GitHub repository
   - Select the `server` directory
   - Name: `elite247-api`

3. **Configure Build Settings**
   ```
   Build Command: npm install
   Start Command: node index.js
   Environment: Node
   ```

4. **Add Environment Variables**
   ```
   ELITE_DATABASE_URL=<your-database-url>
   JWT_SECRET=<generate-strong-secret>
   PORT=4000
   NODE_ENV=production
   EMAIL_HOST=<smtp-host>
   EMAIL_PORT=587
   EMAIL_USER=<email>
   EMAIL_PASS=<password>
   ```

5. **Deploy**
   - Render will automatically deploy
   - Wait for deployment to complete
   - Note your API URL: `https://elite247-api.onrender.com`

6. **Run Migrations**
   ```bash
   # In Render shell or via deploy hook
   npx prisma migrate deploy
   node seed-simple.js
   ```

### Option 2: Railway.app

Similar process to Render, with automatic GitHub integration.

### Option 3: Heroku

```bash
# Install Heroku CLI
heroku create elite247-api
git subtree push --prefix server heroku main
heroku config:set ELITE_DATABASE_URL=<url> JWT_SECRET=<secret>
heroku run npx prisma migrate deploy
```

### Option 4: VPS (DigitalOcean, AWS EC2, etc.)

```bash
# On server
git clone <your-repo>
cd Elite247/server
npm install
npm run prisma:migrate

# Use PM2 for process management
npm install -g pm2
pm2 start index.js --name elite247-api
pm2 save
pm2 startup
```

---

## 🌐 Frontend Deployment

### Website (Public Site)

#### Vercel (Recommended)

1. **Import Project**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Select `website` directory

2. **Configure**
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

3. **Environment Variables**
   ```
   VITE_API_URL=https://elite247-api.onrender.com/api
   ```

4. **Deploy** - Automatic on git push

#### Netlify

Similar process, just select `website` folder and set build command to `npm run build`.

### Admin Panel

Same deployment process as website, but:
- Select `panel` directory
- Use `REACT_APP_API_URL` instead of `VITE_API_URL`
- Framework: Create React App

---

## 🗄️ Database Options

### Option 1: SQLite (Default)

- **Pros**: Simple, no setup, bundled with backend
- **Cons**: Not suitable for high traffic
- **Best for**: Small to medium sites, prototypes
- **Deployment**: File-based, deployed with backend code

### Option 2: PlanetScale (MySQL)

1. Create account at [planetscale.com](https://planetscale.com)
2. Create new database
3. Get connection string
4. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "mysql"
     url      = env("ELITE_DATABASE_URL")
     relationMode = "prisma"
   }
   ```
5. Update `ELITE_DATABASE_URL` in environment variables
6. Run migrations: `npx prisma migrate deploy`

### Option 3: AWS RDS (MySQL)

1. Create RDS MySQL instance
2. Configure security groups
3. Get connection string
4. Update environment variables
5. Run migrations

### Option 4: Supabase (PostgreSQL)

1. Create project at [supabase.com](https://supabase.com)
2. Get connection string
3. Change Prisma provider to `postgresql`
4. Run migrations

---

## 🔐 Security Configuration

### Update CORS Settings
```javascript
// server/index.js
app.use(cors({
  origin: [
    'https://elite247.com',
    'https://admin.elite247.com'
  ],
  credentials: true
}));
```

### Change Admin Password
```bash
# SSH into backend or use admin panel
# Hash new password and update user record
```

### Generate Strong JWT Secret
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Enable HTTPS
- Vercel/Netlify provide automatic HTTPS
- For custom domains, use Let's Encrypt

---

## 📧 Email Configuration

### Using Gmail

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-specific-password
```

**Note**: Enable 2-factor auth and create app-specific password

### Using SendGrid

```env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASS=<your-sendgrid-api-key>
```

### Using Mailgun, AWS SES, etc.

Similar configuration - check provider documentation.

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Render
        # Add render deploy webhook or API call
        
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        # Vercel auto-deploys via GitHub integration
```

---

## 📊 Monitoring & Analytics

### Error Tracking
- **Sentry**: Add to both frontend and backend
  ```bash
  npm install @sentry/node @sentry/react
  ```

### Analytics
- Google Analytics for website
- Mixpanel/Amplitude for user behavior
- Backend logging with Winston or Bunyan

### Uptime Monitoring
- UptimeRobot
- Pingdom
- StatusCake

---

## 🔧 Post-Deployment Tasks

1. **Test All Features**
   - Login to admin panel
   - Create/edit/delete content
   - Submit forms
   - Upload files
   - Check email notifications

2. **Set Up Backups**
   - Database backups (daily)
   - File uploads backup
   - Code repository backups

3. **Configure Domain**
   - Point DNS to Vercel/Netlify
   - Set up www redirect
   - Enable HTTPS

4. **SEO Setup**
   - Submit sitemap to Google
   - Set up Google Search Console
   - Configure robots.txt
   - Add Open Graph tags

5. **Performance**
   - Enable CDN for static assets
   - Configure caching headers
   - Optimize images
   - Enable gzip compression

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check logs
heroku logs --tail
# or render.com logs dashboard
# or ssh into VPS and check:
pm2 logs elite247-api
```

### Database connection errors
- Verify ELITE_DATABASE_URL is correct
- Check firewall/security groups
- Ensure database is running
- Run `npx prisma generate`

### CORS errors
- Add frontend URL to CORS whitelist
- Check protocol (http vs https)
- Verify credentials setting

### File uploads failing
- Check file size limits
- Verify uploads directory permissions
- Check disk space
- Ensure multer is properly configured

---

## 📝 Environment Variables Checklist

### Backend (.env)
```env
ELITE_DATABASE_URL=
JWT_SECRET=
PORT=4000
NODE_ENV=production
EMAIL_HOST=
EMAIL_PORT=
EMAIL_USER=
EMAIL_PASS=
```

### Website (.env)
```env
VITE_API_URL=https://api.elite247.com/api
```

### Panel (.env)
```env
REACT_APP_API_URL=https://api.elite247.com/api
```

---

## 🆘 Support

For deployment issues:
1. Check service status pages (Render, Vercel, etc.)
2. Review error logs
3. Consult platform documentation
4. Check GitHub issues

---

**Success Criteria:**
✅ All three apps deployed and accessible  
✅ API responding to requests  
✅ Admin login working  
✅ Content management functional  
✅ Forms submitting successfully  
✅ File uploads working  
✅ Email notifications sent  
✅ Database accessible  
✅ HTTPS enabled  
✅ Monitoring configured  

**Deployment Complete! 🎉**
