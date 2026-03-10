// Test MySQL database connection
const { PrismaClient } = require('@prisma/client');

async function testConnection() {
  const prisma = new PrismaClient();
  
  try {
    console.log('Testing database connection...');
    await prisma.$connect();
    console.log('✅ Database connection successful!');
    console.log('Database is ready for migrations.');
    await prisma.$disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Database connection failed:');
    console.error(error.message);
    console.log('\nPlease check:');
    console.log('1. MySQL service is running');
    console.log('2. Database "elite247_cms" exists');
    console.log('3. DATABASE_URL in .env is correct');
    console.log('\nSee DATABASE_SETUP.md for detailed instructions.');
    await prisma.$disconnect();
    process.exit(1);
  }
}

testConnection();
