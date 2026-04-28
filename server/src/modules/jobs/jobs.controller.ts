/// <reference path="../../types/express.d.ts" />
import { Request, Response } from "express";
import prisma from "../../prisma/client";

export const getJobs = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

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
