import dotenv from "dotenv";
dotenv.config();
import express from "express";
import userRouter from "./routes/userRoutes.js";
import postRouter from "./routes/postRoutes.js";
import connectDB from "./db/db.js";

const app = express();
app.use(express.json());
connectDB();

app.use("/api/v1/user", userRouter);
app.use("/api/v1/post", postRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
