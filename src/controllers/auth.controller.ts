import { Request, Response } from "express";

export const signUp = async (req: Request, res: Response) => {
  return res.status(200).json({ message: "OK" });
};
