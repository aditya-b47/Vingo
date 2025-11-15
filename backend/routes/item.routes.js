import express from "express";
import isAuth from "../middlewares/isAuth.js";
import { addItem} from "../controllers/items.controller.js";
import { upload } from "../middlewares/multer.js";
import { editItem  } from "../controllers/items.controller.js";


const itemRouter = express.Router();

itemRouter.post("/add-item",isAuth,upload.single("image"),addItem)
itemRouter.post("/edit-item/:itemId",isAuth,upload.single("image"),editItem)

export default itemRouter; // When a POST request is made to /api/item/add-item:
// First, the isAuth middleware runs to check if the user is authenticated.
// If authenticated, the addItem controller is called to handle the request and add a new item for the authenticated user.