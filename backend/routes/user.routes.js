import express from "express";
import { getCurrentUser } from "../controllers/user.controller.js";
import isAuth from "../middlewares/isAuth.js";

const userRouter = express.Router();

userRouter.get("/current",isAuth ,getCurrentUser)
//When a GET request is made to /api/user/current:
// First, the isAuth middleware runs to check if the user is authenticated.
// If authenticated, the getCurrentUser controller is called to handle the request and return the current user's data.
export default userRouter;