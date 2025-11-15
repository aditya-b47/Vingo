dotenv.config()
import dotenv from "dotenv"
import express from "express"
import connectDb from "./config/db.js"
import cookieParser from "cookie-parser"
import authRouter from "./routes/auth.routes.js"
import userRouter from "./routes/user.routes.js"
import cors from "cors"   // It allows your server to accept requests from different origins
import shopRouter from "./routes/shop.routes.js"
import itemRouter from "./routes/item.routes.js"
const app = express()
const port=process.env.PORT || 5000
app.use(cors({  // you can specify which origins are allowed to access your server (e.g., your frontend running on a different port).
  origin:"http://localhost:5173",
  credentials:true,
}))
app.use(express.json()) // This middleware parses incoming JSON requests and puts the parsed data in req.body.
app.use(cookieParser())  // This middleware parses cookies attached to the client request object. After this middleware, you can access cookies using req.cookies.  
app.use("/api/auth",authRouter) 
app.use("/api/user",userRouter)
app.use("api/shop",shopRouter)
app.use("/api/item",itemRouter)

app.listen(port, ()=>{
  connectDb()
  console.log(`server started at ${port}`)
})