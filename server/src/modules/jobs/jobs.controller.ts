import { Request, Response } from "express";

export const getJobs = async (req: Request, res: Response) => {
  try {
    res.json({ message: "Jobs endpoint working 🚀" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
