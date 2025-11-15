import multer from "multer";

const storage = multer.diskStorage({  // multer.diskStorage is used to store the image in the local storage
  destination: (req,file,cb)=>{  // cb is a callback function
    cb(null,"/public")  // this is the folder where the image will be stored
  },
  filename: (req,file,cb)=>{
    cb(null,file.originalname) // this will keep the original name of the file
  }
})

export const upload = multer({storage}) 