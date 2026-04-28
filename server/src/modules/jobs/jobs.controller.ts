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

export const createJob = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { title, company, status, notes } = req.body;

    if (!title || !company) {
      return res.status(400).json({ message: "Title and company required" });
    }

    const job = await prisma.job.create({
      data: {
        title,
        company,
        status: status || "Applied",
        notes,
        userId,
      },
    });

    res.status(201).json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
