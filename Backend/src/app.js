import express from "express";

const app = express();

// middleware 
app.use(express.json());

// Import routes
import router from "./routes/user.routes.js";
import postRouter from "./routes/post.routes.js"

// Routes Declaration
app.use("/api/v1/users", router);
app.use("/api/v1/post", postRouter)

//route url: http://localhost:8000/api/v1/users/register

export default app;
