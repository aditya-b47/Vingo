import express from "express"
import { googleAuth, resetPassword, sendOtp, signIn, signOut, signUp, verifyOtp } from "../controllers/auth.controllers.js"

const authRouter = express.Router() // express.Router() is a function provided by Express to create modular, mountable route handlers.

authRouter.post("/signup",signUp) // post = send data to server (create/update)
authRouter.post("/signin",signIn)
authRouter.get("/signout",signOut)//get = get data from server (read)
authRouter.post("/send-otp",sendOtp)
authRouter.post("/verify-otp",verifyOtp)
authRouter.post("/reset-password",resetPassword)
authRouter.post("/google-auth", googleAuth)

export default authRouter