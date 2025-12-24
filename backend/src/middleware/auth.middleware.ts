import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Middleware to verify JWT token
export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get token from header
    const token = req.headers.authorization?.split(" ")[1];

    // If token missing
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // Verify token
    const decoded = jwt.verify(token, "secret") as { id: string };

    // Attach user id to request
    (req as any).userId = decoded.id;

    next(); // move to next route
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
