import dotenv from "dotenv";
import jwt from "jsonwebtoken";
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;

const userMiddleware = (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Invalid token",
      });
    }

    const token = header.split(" ")[1];

    const userVerified = jwt.verify(token, JWT_SECRET);

    if (userVerified) {
      req.userId = userVerified.userId;
      req.username = userVerified.username;
      next();
    } else {
      return res.status(401).json({
        message: "User not authorized",
      });
    }
  } catch (e) {
    console.error("Error while authorizing user", e);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export default userMiddleware;
