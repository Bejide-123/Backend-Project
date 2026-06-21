import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";

export const authMiddleware = async (req, res, next) => {
      try {
            let token;

            // Get token from Authorization header
            if (
                  req.headers.authorization &&
                  req.headers.authorization.startsWith("Bearer")
            ) {
                  token = req.headers.authorization.split(" ")[1];
            }
            // Or get token from cookies
            else if (req.cookies?.jwt) {
                  token = req.cookies.jwt;
            }

            // No token found
            if (!token) {
                  return res.status(401).json({
                        error: "Not authorized, token not found",
                  });
            }

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Find user
            const user = await prisma.user.findUnique({
                  where: {
                        id: decoded.userId,
                  },
            });

            // User doesn't exist
            if (!user) {
                  return res.status(401).json({
                        error: "User not found",
                  });
            }

            // Attach user to request
            req.user = user;

            next();
      } catch (error) {
            console.error("Auth middleware error:", error);

            return res.status(401).json({
                  error: "Not authorized, invalid token",
            });
      }
};