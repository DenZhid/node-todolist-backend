import { Router } from "express";
import { isValidAccessToken } from "../auth/token.js";
import { AppError } from "../errors.js";

export const loginRouter = Router();

function parseToken(body: unknown): string {
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    throw new AppError(400, "Invalid request body");
  }

  const record = body as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (key !== "token") {
      throw new AppError(400, `Unexpected field: ${key}`);
    }
  }

  const value = record.token;
  if (value === undefined || value === null || value === "") {
    throw new AppError(400, "token is required");
  }
  if (typeof value !== "string") {
    throw new AppError(400, "token must be a string");
  }

  const token = value.trim();
  if (!token) {
    throw new AppError(400, "token is required");
  }
  return token;
}

loginRouter.post("/", (req, res) => {
  const token = parseToken(req.body);

  if (!isValidAccessToken(token)) {
    throw new AppError(401, "Unauthorized");
  }

  res.status(204).send();
});
