import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../config/config.js";
import { generateOtp , getEmailVerifyOtpHtml , getPasswordResetOtpHtml, getWelcomeEmailHtml } from "../utils/utils.js";
import  { sendEmail }  from "../services/email.service.js";


// Register a new user and set token cookie
export const register = async (req, res) => {
    try {

        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const exitingUser = await userModel.findOne({ email });

        if (exitingUser) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({ fullName, email, password: hashedPassword });
        await user.save();

        const token = jwt.sign({ id: user._id }, config.JWT_SECRET, { expiresIn: "7d" });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        sendEmail(
            user.email,
            'Welcome to Our App',
            '',
            getWelcomeEmailHtml(user.fullName, `${config.CLIENT_URL}/auth/login`)
        );
         
        res.status(201).json({ success: true, message: "User registered successfully" });
    }
    catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }

}


// Login user and set token cookie
export const login = async (req, res) => {
    try {
        const {email, password} = req.body;

        if (!email || !password) {
            return res.status(400).json({success: false, message: 'Email and Password are required'});            
        }

        const user = await userModel.findOne({email});
        
        if (!user) {
            return res.status(400).json({success: false, message: 'Invalid Credentials'});            
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({success: false, message: 'Invalid Credentials'});            
        }

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        res.status(200).json({success: true, message: 'Login Successful'});

    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}


// Logout user by clearing the token cookie
export const logout = (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        });

        res.status(200).json({success: true, message: 'Logout Successful'});
    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}


// send verification OTP to the user email
export const sendVerifyOtp = async (req, res) => {
   try {
        const  id  = req.id;

        const user = await userModel.findById(id);

        if (!user) {
            return res.status(404).json({success: false, message: 'User not found'});
        }

        if (user.isAccountVerified) {
            return res.status(400).json({success: false, message: 'Account Already Verified'});            
        }

        const otp = generateOtp();

        user.verifyOtp = otp;
        user.verifyOtpExpireAt = Date.now() + 10 * 60 * 1000; // OTP valid for 10 minutes
        await user.save();

        // Send OTP to user's email
        await sendEmail(
            user.email,
            'Email Verification OTP',
            '',
            getEmailVerifyOtpHtml(user.email, otp)
        );

        res.status(200).json({success: true, message: 'OTP sent successfully'});

   }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }

}


// verify user email using OTP
export const verifyEmail = async (req, res) => {
    try {
        const { otp } = req.body;
        const id = req.id;

        if (!id || !otp) {
            return res.status(400).json({success: false, message: 'Missing Details'});            
        }
         
        const user = await userModel.findById(id);

        if (user.verifyOtp !== otp || user.verifyOtp === '') {
            return res.status(400).json({success: false, message: 'Invalid OTP'});
        }

        if (user.verifyOtpExpireAt < Date.now()) {
            return res.status(400).json({success: false, message: 'OTP Expired'});
        } 

        user.isAccountVerified = true;
        user.verifyOtp = '';
        user.verifyOtpExpireAt = null;
        await user.save();

        res.status(200).json({success: true, message: 'Email Verified Successfully'});
    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}


// check if the user is authenticated
export const isAuthenticated = async (req, res, next) => {
    try {
        res.status(200).json({success: true, message: 'User is authenticated'});
    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}



// send reset password OTP to the user email
export const sendResetOtp = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({success: false, message: 'Email is required'});            
        }

        const user = await userModel.findOne({email});

        if (!user) {
            return res.status(400).json({success: false, message: 'User Not Found'});            
        }

        const otp = generateOtp();

        user.resetOtp = otp;
        user.resetOtpExpireAt = Date.now() + 10 * 60 * 1000;
        await user.save();

        // Send OTP to user's email
        await sendEmail(
            user.email,
            'Password Reset OTP',
            '',
            getPasswordResetOtpHtml(user.email, otp)
        );

        res.status(200).json({success: true, message: 'OTP sent successfully'});
    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}


// reset user password using OTP
export const resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
        if (!email || !otp || !newPassword) {
            return res.status(400).json({success: false, message: 'Email, OTP and New Password are required'});            
        }

        const user = await userModel.findOne({email});

        if (!user) {
            return res.status(400).json({success: false, message: 'User Not Found'});            
        }

        if (user.resetOtp !== otp || user.resetOtp === '') {
            return res.status(400).json({success: false, message: 'Invalid OTP'});
        }

        if (user.resetOtpExpireAt < Date.now()) {
            return res.status(400).json({success: false, message: 'OTP Expired'});
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetOtp = '';
        user.resetOtpExpireAt = null;
        await user.save();

        res.status(200).json({success: true, message: 'Password reset successfully'});
    }
    catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
}