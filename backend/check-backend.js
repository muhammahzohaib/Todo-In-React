// Quick script to check if backend is running and configured correctly
import { config } from "dotenv";
config();

console.log('🔍 Checking Backend Configuration...\n');

// Check environment variables
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;

console.log('📋 Environment Variables:');
console.log(`   PORT: ${PORT}`);
console.log(`   MONGO_URI: ${MONGO_URI ? '✅ Set' : '❌ NOT SET (Required!)'}\n`);

if (!MONGO_URI) {
  console.log('❌ ERROR: MONGO_URI is not set!');
  console.log('\n📝 Create a .env file in the backend directory with:');
  console.log('   MONGO_URI=mongodb://localhost:27017/todo-app');
  console.log('   PORT=5000');
  console.log('\nOr for MongoDB Atlas:');
  console.log('   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-app');
  process.exit(1);
}

// Test MongoDB connection
import { connect } from "mongoose";

console.log('🔌 Testing MongoDB Connection...');
connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connection successful!\n');
    console.log('✅ Backend is ready to run!');
    console.log(`\n🚀 Start the server with: npm run dev`);
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    console.log('\n💡 Troubleshooting:');
    console.log('   1. Make sure MongoDB is running locally, OR');
    console.log('   2. Check your MongoDB Atlas connection string');
    console.log('   3. Verify network access for MongoDB Atlas');
    process.exit(1);
  });
