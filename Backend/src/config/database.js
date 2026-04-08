import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connectionInstant = await mongoose.connect(
      `${process.env.MONGO_URI}`,
    );
    console.log(`Mongodb Connocted Successfully: 
            ${connectionInstant.connection.host}`);
  } catch (error) {
    console.log(`Mongodb connection fail`, error);
    process.exit(1);
  }
};

export default connectDB;
