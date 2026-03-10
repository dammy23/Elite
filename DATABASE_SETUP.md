# Database Setup Guide

## Prerequisites

### 1. Install MySQL

If you don't have MySQL installed, download and install it from:
- **Windows**: https://dev.mysql.com/downloads/installer/
- Or use **XAMPP**: https://www.apachefriends.org/ (includes MySQL)
- Or use **Docker**: `docker run --name mysql-elite247 -e MYSQL_ROOT_PASSWORD=password -p 3306:3306 -d mysql:8.0`

### 2. Start MySQL Service

**Option A: Using XAMPP**
- Open XAMPP Control Panel
- Start Apache and MySQL modules

**Option B: Using Windows Services**
- Press `Win + R`, type `services.msc`
- Find "MySQL" service and start it

**Option C: Using Docker**
```bash
docker start mysql-elite247
```

### 3. Create the Database

**Using MySQL Command Line:**
```bash
mysql -u root -p
# Enter your password when prompted

CREATE DATABASE elite247_cms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

**Using phpMyAdmin (XAMPP):**
- Open http://localhost/phpmyadmin
- Click "New" to create a database
- Name it: `elite247_cms`
- Collation: `utf8mb4_unicode_ci`

### 4. Update .env File

Update the `ELITE_DATABASE_URL` in the `.env` file with your actual credentials:

```env
# If using XAMPP (usually no password)
ELITE_DATABASE_URL="mysql://root@localhost:3306/elite247_cms"

# If you set a password
ELITE_DATABASE_URL="mysql://root:your_password@localhost:3306/elite247_cms"

# If using Docker with the command above
ELITE_DATABASE_URL="mysql://root:password@localhost:3306/elite247_cms"
```

### 5. Run Prisma Migrations

After setting up MySQL and creating the database:

```bash
npm run prisma:generate
npm run prisma:migrate
```

### 6. Seed Initial Data

```bash
npm --prefix ./server run seed
```

## Troubleshooting

### Error: "Can't connect to MySQL server"
- Ensure MySQL service is running
- Check if port 3306 is not blocked
- Verify firewall settings

### Error: "Unknown database"
- Make sure you created the `elite247_cms` database
- Check database name spelling in .env

### Error: "Access denied"
- Verify username and password in ELITE_DATABASE_URL
- Check MySQL user permissions

## Alternative: Using SQLite for Development

If you prefer not to install MySQL for local development, you can temporarily use SQLite:

1. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}
```

2. Update `.env`:
```env
ELITE_DATABASE_URL="file:./dev.db"
```

3. Run migrations:
```bash
npm run prisma:migrate
```

**Note**: Switch back to MySQL for production deployment.
