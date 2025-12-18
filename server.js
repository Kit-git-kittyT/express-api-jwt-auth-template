import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import logger from "morgan";

import testJwtRouter from "./controllers/test-jwt.js"
import authRouter from "./controllers/auth.js"
import userRouter from "./controllers/users.js"

dotenv.config();

const app = express();

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.use(cors());
app.use(express.json());
app.use(logger('dev'));

// Routes go here

app.use("/test-jwt", testJwtRouter);
app.use("/auth", authRouter);
app.use('/users', userRouter);

app.listen(3000, () => {
  console.log('The express app is ready!');
});