import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✓ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`\n❌ MongoDB Connection Failed!`);
    console.error(`Error: ${error.message}\n`);
    console.log('📝 Please set up MongoDB to use this application:');
    console.log('   1. Use MongoDB Atlas (cloud): See MONGODB_SETUP.md');
    console.log('   2. Install MongoDB locally');
    console.log('   3. Update MONGODB_URI in backend/.env\n');
    console.log('⚠️  Server will continue running but database features won\'t work.\n');
    // Don't exit - let server run for API testing
  }
};

export default connectDB;
