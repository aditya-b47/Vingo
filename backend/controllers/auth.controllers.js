import User from "../models/user.models.js";
import bcrypt from "bcryptjs";
import genToken from "../utils/token.js";
import { sendotpMail } from "../utils/mail.js";
export const signUp = async (req, res) => {
  try {
    const { fullName, email, password, mobile, role } = req.body;
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists." });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be atleast 6 characters" });
    }
    if (mobile.length < 10) {
      return res
        .status(400)
        .json({ message: "Mobile number must be at least of 10 digits" });
    }

    const hashedPassword = await bcrypt.hash(password, 10); // password hashing with bcrypt.js 
    user = await User.create({
      fullName,
      email,
      role,
      mobile,
      password: hashedPassword,
    });

    const token = await genToken(user._id); // Calls the genToken function with the user's ID to create a JWT (JSON Web Token) for authentication.
    res.cookie("token", token, {
      secure: false, // The cookie can be sent over HTTP (not just HTTPS).
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true, // The cookie cannot be accessed by JavaScript on the client side (helps prevent XSS attacks).
    });

    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json(`signup error ${error}`);
  }
};

export const signIn = async (req, res) => {
  try {
    const { fullName, email, password, mobile, role } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User does not exists." });
    }

    const isMatch = await bcrypt.compare(password, user.password); //comparing the password by .compare method
    if (!isMatch) {
      return res.status(400).json({ message: "incorrect password" });
    }

    const token = await genToken(user._id);
    res.cookie("token", token, {
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json(`signIn error ${error}`);
  }
};

export const signOut = async (req, res) => {
  try {
    res.clearCookie("token"); // This line clears the cookie named "token" from the client's browser, effectively logging the user out by removing their authentication token.
    return res.status(200).json({ message: "log out successfully" });
  } catch (error) {
    return res.status(500).json(`sign out error ${error}`);
  }
};

export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User does not exists." });
    }

    const otp = Math.floor(1000 + Math.random() * 9000).toString(); // whatever otp will come it will converted into string by toString()
    user.resetOtp = otp; // generated otp will be stored in resetOtp
    user.otpExpires = Date.now() + 5 * 60 * 1000; // otp will expire in 5 mins
    user.isOtpVerified = false;
    await user.save();
    await sendotpMail(email, otp);
    return res.status(200).json({ message: "otp sent successfully" });
  } catch (error) {
    return res.status(500).json(`send otp error ${error}`);
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });
    if (!user || user.resetOtp != otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: "invalid/expired otp." });
    }
    user.isOtpVerified = true;
    user.resetOtp = false;
    user.otpExpires = undefined;
    await user.save();
    return res.status(200).json({ message: "verified!!" });
  } catch (error) {
    return res.status(500).json(`verify otp error ${error}`);
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    const user = await User.findOne({ email });
    if (!user || !user.isOtpVerified) {
      return res.status(400).json({ message: "otp verification required" });
    }
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.isOtpVerified = false;
    await user.save();
    return res.status(200).json({ message: "Password reset successfully" });
  } catch (error) {
    return res.status(500).json(`Reset password ${error}`);
  }
};

export const googleAuth = async (req, res) => {
  try {
    const { fullName, email, mobile, role} = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        fullName,
        email,
        mobile,
        role,
      });
    }
    const token = await genToken(user._id);
    res.cookie("token", token, {
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json(`google auth error ${error}`);
  }
};
