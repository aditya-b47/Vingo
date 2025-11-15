import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // when we write new mongoose.Schema then moongoose ke andar new schema create ho jaayega
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
    },
    mobile: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "owner", "deliverboy"], // The enum option in Mongoose is used to validate that the value assigned to the field is one of the allowed values in the array.
      required: true,
    },
    resetOtp: {
      type: String,
    },
    isOtpVerified: {
      type: Boolean,
      default: false,
    },
    otpExpires: {
      type: Date,
    },
  },
  { timestamps: true } // this will create createdAt and updatedAt fields automatically to update the time in database
);

const User = mongoose.model("User", userSchema); // User is the name of the model and userSchema is the schema we created above 

export default User;
