import app from "./app.js";
import dotenv from "dotenv";
import connectDB from "./config/database.js";

dotenv.config()

// dotenv.config({
//     path: "../../.env",
// });

const port = process.env.PORT || 4000;

const startServer = async () => {
  try {
    console.log('MONGODB_URL', process.env.MONGO_URI)
    await connectDB();

    app.on("error", (error) => {
      console.log("ERROR", error);
      throw error;
    });

    app.listen(port, () => {
      console.log(`Server is running on port: ${port}`);
    });
  } catch (error) {
    console.log("Mongodb Connextion fail!: ",error)
  }
};

startServer()