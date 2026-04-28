import { Request, Response } from "express";
import prisma from "../../prisma/client";

export const getJobs = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;

    const jobs = await prisma.job.findMany({
      where: {
        userId,
      },
      orderBy: {
        appliedDate: "desc",
      },
    });

    res.json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
