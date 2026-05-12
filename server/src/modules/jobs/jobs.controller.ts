/// <reference path="../../types/express.d.ts" />
import { Request, Response } from "express";
import prisma from "../../prisma/client";

export const getJobs = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const status = req.query.status as string | undefined;
    const search = req.query.search as string | undefined;

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const skip = (page - 1) * limit;

    const [jobs, total] = await Promise.all([
      prisma.job.findMany({
        where: {
          userId,
          ...(status ? { status } : {}),
          ...(search
            ? {
                OR: [
                  { title: { contains: search, mode: "insensitive" } },
                  { company: { contains: search, mode: "insensitive" } },
                ],
              }
            : {}),
        },
        orderBy: { appliedDate: "desc" },
        skip,
        take: limit,
      }),

      prisma.job.count({
        where: { userId, ...(status ? { status } : {}) },
      }),
    ]);

    res.json({
      data: jobs,
      meta: {
        total,
        page,
        lastPage: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const createJob = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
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

export const deleteJob = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const id = req.params.id;

    if (!id || Array.isArray(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const job = await prisma.job.findUnique({
      where: { id },
    });

    if (!job || job.userId !== userId) {
      return res.status(404).json({ message: "Job not found" });
    }

    await prisma.job.delete({
      where: { id },
    });

    res.json({ message: "Job deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateJobStatus = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const { status } = req.body;
    const id = req.params.id;

    if (!id || Array.isArray(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const job = await prisma.job.findUnique({
      where: { id },
    });

    if (!job || job.userId !== userId) {
      return res.status(404).json({ message: "Job not found" });
    }

    const updatedJob = await prisma.job.update({
      where: { id },
      data: { status },
    });

    res.json(updatedJob);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getJobStats = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;

    const [total, applied, interview, offer] = await Promise.all([
      prisma.job.count({ where: { userId } }),
      prisma.job.count({ where: { userId, status: "Applied" } }),
      prisma.job.count({ where: { userId, status: "Interview" } }),
      prisma.job.count({ where: { userId, status: "Offer" } }),
    ]);

    res.json({
      total,
      applied,
      interview,
      offer,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
