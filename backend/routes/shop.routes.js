import express from "express";
import { createEditShop, getMyShop } from "../controllers/shop.controller.js";
import isAuth from "../middlewares/isAuth.js";
import { upload } from "../middlewares/multer.js";



const shopRouter = express.Router();

shopRouter.post("/create-edit",isAuth,upload.single("image"),createEditShop)
shopRouter.get("/get-my",isAuth,getMyShop) 


export default shopRouter;// When a POST request is made to /api/shop/create-edit:
// First, the isAuth middleware runs to check if the user is authenticated.
// If authenticated, the createEditShop controller is called to handle the request and create or edit the shop for the authenticated user.