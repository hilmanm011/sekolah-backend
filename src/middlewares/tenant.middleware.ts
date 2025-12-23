import { Request, Response, NextFunction } from "express";

export const tenantContext = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const tenantCode = req.headers["x-tenant-code"] as string;

  if (!tenantCode) {
    return res.status(400).json({ message: "Missing X-Tenant-Code header" });
  }

  req.tenantCode = tenantCode; // nanti extend type Request biar ada ini
  next();
};
