import bcrypt from "bcrypt";
import { prisma } from "../libs/prisma";
import { SchoolLevel } from "@prisma/client";

export const createTenant = async (
  schoolName: string,
  email: string,
  password: string,
  level: keyof typeof SchoolLevel
) => {
  const hashed = await bcrypt.hash(password, 10);
  const tenant = await prisma.tenant.create({
    data: {
      tenantCode: schoolName.toLowerCase().replace(/\s+/g, "-"),
      schoolName,
      level: SchoolLevel[level],
      users: {
        create: {
          name: "Admin " + schoolName,
          email,
          passwordHash: hashed,
          role: "admin",
        },
      },
      subscriptions: {
        create: {
          plan: "Basic",
          startDate: new Date(),
          paymentStatus: "paid",
        },
      },
    },
  });

  return tenant;
};
