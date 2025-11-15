import { upload } from "../middlewares/multer.js";
import Shop from "../models/shop.model.js";
import uploadOnCloudinary from "../utils/cloudinary.js";

export const createEditShop =  async(req,res) =>{
  try {
    const {name,city,state,address} = req.body;
    let image;
    if(req.file){
      image = await uploadOnCloudinary(req.file.path)  // we are uploading the image to cloudinary and getting the url of the image so that we can store it in the database and can show it on the frontend
    }
    let shop = await Shop.findOne({owner:req.userId}) // we are checking if the user already has a shop
    if(!shop){
      shop = await Shop.create({
        name,city,state,address,image,owner:req.userId // req.userId is coming from the isAuth middleware
      })   
    }else{
      shop = await Shop.findByIdAndUpdate(shop._id,{
        name,city,state,address,image,owner:req.userId // req.userId is coming from the isAuth middleware
      },{new:true}) 
    }

    await shop.populate("owner") // we are populating the owner field with the user details
    return res.status(201).json(shop)
  } catch (error) {
    return res.status(500).json({message:`create shop error ${error}`})
  }
}

export const getMyShop = async (res,req) =>{
  try {
    const shop = await Shop.findOne({owner:req.userId}).populate("owner") // we are populating the owner field with the user details it means we are getting the user details of the owner of the shop
    if(!shop){
      return null
    }
    return res.status(200).json(shop)
  } catch (error) {
    return res.status(500).json({message:`get my shop error ${error}`})
  }
}
