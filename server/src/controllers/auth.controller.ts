import { Request, Response } from "express";
import bcrypt from "bcrypt";
import prisma from "../prisma/client";

export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { email, password: hashedPassword },
  });

  res.json(user);
};
