import Farmer from "../models/Farmer.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";



export const registerFarmer = async (req, res) => {
  try {
    const {
      full_name,
      mobile_no,
      email,
      password,
      address,
      state,
      district,
      village,
    } = req.body;

    const existingFarmer = await Farmer.findOne({ email });

    if (existingFarmer) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const farmer = await Farmer.create({
      full_name,
      mobile_no,
      email,
      password: hashedPassword,
      address,
      state,
      district,
      village,
    });

    res.status(201).json({
      message: "Farmer registered successfully",
      farmer,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
export const loginFarmer = async (req, res) => {
  try {
    const { email, password } = req.body;

    const farmer = await Farmer.findOne({ email });

    if (!farmer) {
      return res.status(400).json({
        message: "Farmer not found",
      });
    }

    const isPasswordMatched = await bcrypt.compare(password, farmer.password);

    if (!isPasswordMatched) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      { id: farmer._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Farmer logged in successfully",
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};