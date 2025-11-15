import uploadOnCloudinary from "../utils/cloudinary.js";
import Item from "../models/item.model.js";
import Shop from "../models/shop.model.js";

export const addItem = async (req,res)=>{
  try {
    const {name,category,foodType,price} = req.body
    let image;
    if(req.file){
      image = await uploadOnCloudinary(req.file.path) // we are uploading the image to cloudinary and getting the url of the image so that we can store it in the database and can show it on the frontend
    }

    const shop = await Shop.findOne({owner:req.userId})
    if(!shop){
      return res.status(400).json({message:"Shop not found"}) // if the user does not have a shop then we will return an error
    }
    const item = await Item.create({
      name,image,category,foodType,price,shop:shop._id // req.userId is coming from the isAuth middleware
    })

    return res.status(201).json(item)
  } catch (error) {
    return res.status(500).json({message:`add item error ${error}`})  }
}

export const editItem = async(req,res)=>{
  try {
    const itemId = req.params.itemId // we are getting the itemId from the params, params are the part of the url which are dynamic
    const {name,category,foodType,price} = req.body;
    let image;
    if(req.file){
      image = await uploadOnCloudinary(req.file.path)
    }

    const item = await Item.findByIdAndUpdate(itemId,{
      name,category,foodType,price,image
    },{new:true}) // new:true is used to return the updated document

    if(!item){
      return res.status(400).json({message:"item not found"})
    }else{
      return res.status(200).json(item)
    }
  } catch (error) {
    return res.status(500).json({message:`edit item error ${error}`})
  }
}