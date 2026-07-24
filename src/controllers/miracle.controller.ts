import type { Request, Response } from "express";
import { Prisma } from "../../generated/prisma/client.ts";
import * as miracleService from "../services/miracle.service.ts";

function isNotFound(err: unknown) {
  return (
    err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025"
  );
}

export async function getAll(_req: Request, res: Response) {
  const miracles = await miracleService.getAll();
  res.json(miracles);
}

export async function getById(req: Request, res: Response) {
  const miracle = await miracleService.getById(String(req.params.id));
  if (!miracle) {
    res.status(404).json({ error: "Miracle not found" });
    return;
  }
  res.json(miracle);
}

export async function create(req: Request, res: Response) {
  const { name, country, city, date, description } = req.body ?? {};
  if (
    typeof name !== "string" ||
    typeof country !== "string" ||
    typeof city !== "string" ||
    typeof date !== "string" ||
    typeof description !== "string"
  ) {
    res.status(400).json({
      error: "name, country, city, date, description are required strings",
    });
    return;
  }

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) {
    res.status(400).json({ error: "date must be a valid ISO date string" });
    return;
  }

  const miracle = await miracleService.create({
    name,
    country,
    city,
    date: parsedDate,
    description,
  });
  res.status(201).json(miracle);
}

export async function putById(req: Request, res: Response) {
  const { name, country, city, date, description } = req.body ?? {};
  const data: Prisma.MiracleUpdateInput = {};

  if (name !== undefined) {
    if (typeof name !== "string") {
      res.status(400).json({ error: "name must be a string" });
      return;
    }
    data.name = name;
  }
  if (country !== undefined) {
    if (typeof country !== "string") {
      res.status(400).json({ error: "country must be a string" });
      return;
    }
    data.country = country;
  }
  if (city !== undefined) {
    if (typeof city !== "string") {
      res.status(400).json({ error: "city must be a string" });
      return;
    }
    data.city = city;
  }
  if (description !== undefined) {
    if (typeof description !== "string") {
      res.status(400).json({ error: "description must be a string" });
      return;
    }
    data.description = description;
  }
  if (date !== undefined) {
    if (typeof date !== "string") {
      res.status(400).json({ error: "date must be a string" });
      return;
    }
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) {
      res.status(400).json({ error: "date must be a valid ISO date string" });
      return;
    }
    data.date = parsedDate;
  }

  try {
    const miracle = await miracleService.putById(String(req.params.id), data);
    res.json(miracle);
  } catch (err) {
    if (isNotFound(err)) {
      res.status(404).json({ error: "Miracle not found" });
      return;
    }
    throw err;
  }
}

export async function deleteById(req: Request, res: Response) {
  try {
    await miracleService.deleteById(String(req.params.id));
    res.status(204).send();
  } catch (err) {
    if (isNotFound(err)) {
      res.status(404).json({ error: "Miracle not found" });
      return;
    }
    throw err;
  }
}

export async function deleteAll(_req: Request, res: Response) {
  const result = await miracleService.deleteAll();
  res.json({ deleted: result.count });
}
