# MongoDB Setup Guide

## Install MongoDB

### Windows

1. **Download MongoDB Community Server**
   - Visit: https://www.mongodb.com/try/download/community
   - Select Windows version
   - Download the MSI installer

2. **Install MongoDB**
   - Run the downloaded MSI file
   - Choose "Complete" installation
   - Install MongoDB as a Service (recommended)
   - Install MongoDB Compass (GUI tool - optional but recommended)

3. **Verify Installation**
   ```bash
   mongod --version
   ```

4. **Start MongoDB Service**
   MongoDB should start automatically as a service. If not:
   ```bash
   net start MongoDB
   ```

### macOS

Using Homebrew:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

Verify:
```bash
mongod --version
```

### Linux (Ubuntu/Debian)

```bash
# Import MongoDB public GPG key
curl -fsSL https://pgp.mongodb.com/server-7.0.asc | \
   sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg \
   --dearmor

# Add MongoDB repository
echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update and install
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

Verify:
```bash
mongod --version
```

## Alternative: MongoDB Atlas (Cloud)

If you don't want to install MongoDB locally, use MongoDB Atlas (free tier available):

1. **Sign up**: https://www.mongodb.com/cloud/atlas/register
2. **Create a free cluster**
3. **Get connection string**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
4. **Update .env file**:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/elite_consultancy?retryWrites=true&w=majority
   ```
   Replace `username`, `password`, and `cluster` with your actual values

## Connection Test

After installation, test the connection:

```bash
# Start MongoDB (if not running)
mongod

# In another terminal, connect using MongoDB shell
mongosh
```

## Configure for Elite247 Project

1. MongoDB will create the `elite_consultancy` database automatically when you first run the seed script
2. No manual database creation needed
3. Just ensure MongoDB service is running

## Running the Project

```bash
# Seed the database
npm run seed

# Start the server
npm run start:server
```

## MongoDB Compass (GUI)

MongoDB Compass is a visual tool for working with MongoDB:

1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. You'll see the `elite_consultancy` database after seeding
4. Browse collections, view documents, run queries

## Troubleshooting

**MongoDB won't start:**
- Windows: Check Services app, restart "MongoDB" service
- Mac/Linux: `sudo systemctl status mongod`

**Connection refused:**
- Verify MongoDB is running
- Check firewall settings
- Default port is 27017

**Authentication error:**
- Local MongoDB has no authentication by default
- For production, enable authentication:
  ```bash
  mongosh
  use admin
  db.createUser({
    user: "admin",
    pwd: "secure_password",
    roles: ["userAdminAnyDatabase", "dbAdminAnyDatabase", "readWriteAnyDatabase"]
  })
  ```

## Production Considerations

1. **Enable Authentication**: Always enable authentication in production
2. **Use Strong Passwords**: Generate secure passwords
3. **Network Security**: Use firewalls, VPNs, or IP whitelisting
4. **Backups**: Set up automated backups
5. **Monitoring**: Use MongoDB Atlas monitoring or third-party tools
6. **Replica Sets**: Use replica sets for high availability

## Resources

- Official Documentation: https://docs.mongodb.com/
- MongoDB University: https://university.mongodb.com/ (free courses)
- Community Forums: https://www.mongodb.com/community/forums/
