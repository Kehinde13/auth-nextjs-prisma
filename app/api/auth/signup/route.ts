import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import { cookies } from "next/headers";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    // ✅ Parse incoming request body
    const { name, email, password } = await req.json();

    // ✅ Validate required fields
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // ✅ Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    // ✅ Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Save new user in the database
    const newUser = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });

    // ✅ Generate JWT with user ID as payload
    const token = jwt.sign({ userId: newUser.id }, process.env.JWT_SECRET!, {
      expiresIn: "1h", // token expires in 1 hour
    });

    // ✅ Set JWT as an HttpOnly cookie
    (await cookies()).set("token", token, {
      httpOnly: true, // cannot be accessed by JavaScript
      secure: process.env.NODE_ENV === "production", // only use HTTPS in production
      sameSite: "strict", // prevent CSRF
      maxAge: 60 * 60, // cookie expires in 1 hour
      path: "/", // cookie available site-wide
    });

    // ✅ Respond with success
    return NextResponse.json(
      { message: "User created successfully" },
      { status: 201 }
    );
  } catch (error) {
    // ✅ Log error for debugging
    console.error("Signup error:", error);

    // ✅ Send generic error to client
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
