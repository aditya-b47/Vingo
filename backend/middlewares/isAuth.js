import jwt from "jsonwebtoken"; // jwt package is a middleware for authentication
// Middleware to check if the user is authenticated
const isAuth = async (req, res, next) => { // next is a function which will be called if the user is authenticated
  try {
    const token = req.cookies.token; // we are getting the token from the cookies
    if (!token) {
      return res.status(400).json({ message: "token not found" });
    }
    const decodeToken = jwt.verify(token, process.env.JWT_SECRET); // we are verifying the token using the secret key
    if (!decodeToken) {
      return res.status(400).json({ message: "token not verify" }); // if the token is not valid then we will return an error
    }
    req.userId = decodeToken.userId; // if the token is valid then we will get the userId from the token and store it in the req object
    next();
  } catch (error) {
    // Improved error logging
    return res.status(500).json({ message: "is Auth error"});
  }
};
export default isAuth;