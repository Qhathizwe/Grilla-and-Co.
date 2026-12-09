
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authenticateUser = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication required.",
      });
    }

    const token = authorization.split(" ")[1];

    const secret = process.env.JWT_SECRET;

    if (!secret || !token) {
      return res.status(401).json({
        message: "Invalid authentication.",
      });
    }

    const decoded = jwt.verify(token, secret);

    if (
      typeof decoded === "string" ||
      typeof decoded.sub !== "number"
    ) {
      return res.status(401).json({
        message: "Invalid authentication token.",
      });
    }

    res.locals.userId = decoded.sub;

    next();
  } catch {
    return res.status(401).json({
      message: "Your session is invalid or has expired.",
    });
  }
};
