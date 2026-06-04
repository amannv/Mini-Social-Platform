import dotenv from "dotenv";
import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;

export const signupUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const checkUser = await userModel.findOne({
      username: username,
      email: email,
    });

    if (checkUser) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userCreated = await userModel.create({
      username: username,
      email: email,
      password: hashedPassword,
    });

    if (userCreated) {
      return res.status(200).json({
        message: "User signed up successfully",
      });
    }
  } catch (e) {
    console.error("Error while signing up", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userFind = await userModel.findOne({
      email: email,
    });

    if (!userFind) {
      return res.status(404).json({
        message: "User don't exist",
      });
    }

    const passwordMatch = await bcrypt.compare(password, userFind.password);

    if (userFind && passwordMatch) {
      const token = jwt.sign(
        {
          userId: userFind._id,
          username: userFind.username,
        },
        JWT_SECRET,
      );

      return res.status(200).json({
        token: token,
        message: "User logged in successfully",
      });
    }
  } catch (e) {
    console.error("Error while logging in", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};
