import "express";

export interface AuthUser {
  id: string;
  email: string;
  role: "USER" | "ADMIN";
}

declare module "express-serve-static-core" {
  interface Request {
    user?: AuthUser;
  }
}
