import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  // 🔹 Parse the request body
  const { email, password } = await req.json();

  // 🔹 Validate required fields
  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required" },
      { status: 400 }
    );
  }

  // 🔹 Check if user exists in the database
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 400 }
    );
  }

  // 🔹 Compare provided password with hashed password stored in DB
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 400 }
    );
  }

  // 🔹 Generate JWT token
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, {
    expiresIn: "1h", // token valid for 1 hour
  });

  // 🔹 Store JWT in a secure cookie
  //   - httpOnly: prevents JavaScript access (XSS protection)
  //   - secure: cookie only sent over HTTPS (enabled in production)
  //   - sameSite: strict, prevents CSRF attacks
  //   - maxAge: cookie expires after 1 hour
  //   - path: available throughout the app
  (await cookies()).set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60,
    path: "/",
  });

  // 🔹 Respond with success message
  return NextResponse.json({ message: "Login successful" });
}
