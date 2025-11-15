import { v2 as cloudinary } from 'cloudinary'
import fs from "fs" // fs is file system module which is used to delete the file from local storage after uploading it to cloudinary

const uploadOnCloudinary = async(file) =>{      // we have to send the image which we want to upload
  cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret:process.env.CLOUDINARY_API_SECRET
});
  try {
    const result = await cloudinary.uploader.upload(file) // this will upload the image to cloudinary and return the result
    await fs.unlinkSync(file) // unlinkSync is used to delete the file from local storage after uploading it to cloudinary
    return result.secure_url // secure_url is the url of the image which is uploaded to cloudinary
  } catch (error) {
    fs.unlinkSync(file)
    console.log(error);
  }
}

export default uploadOnCloudinary
