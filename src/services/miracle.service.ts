import type { Prisma } from "../../generated/prisma/client.ts";
import { prisma } from "../lib/prisma.ts";

export function getAll() {
  return prisma.miracle.findMany();
}

export function getById(id: string) {
  return prisma.miracle.findUnique({ where: { id } });
}

export function create(data: Prisma.MiracleCreateInput) {
  return prisma.miracle.create({ data });
}

export function putById(id: string, data: Prisma.MiracleUpdateInput) {
  return prisma.miracle.update({ where: { id }, data });
}

export function deleteById(id: string) {
  return prisma.miracle.delete({ where: { id } });
}

export function deleteAll() {
  return prisma.miracle.deleteMany();
}
