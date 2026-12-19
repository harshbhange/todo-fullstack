import jwt from "jsonwebtoken";
import type { Response, Request, NextFunction } from "express";
import type { JwtPayload } from "../types/express";

export const AuthMiddleWare = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.cookies?.access_token;

  if (!token) {
    res
      .status(401)
      .json({ success: false, message: "Authentication required" });
    return;
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_S_KEY as string,
    ) as JwtPayload;
    req.user = { id: decoded.id, email: decoded.email };
    next();
  } catch {
    res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};
