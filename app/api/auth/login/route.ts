import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
import { serialize } from "cookie";
import { generateAccessToken,generateRefreshToken } from "@/lib/auth";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    
    // 1. Find the user
    const user = await prisma.user.findUnique({
        where: { email },
    });
    
    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // 2. Compare the password with the hashed version in the DB
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }
    
    // 3. Generate the JWT (The ID Card)
    // We store the userId inside the token
    const token = jwt.sign(
        { userId: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: "7d" } // The card expires in 7 days
    );

    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    //  Save Refresh Token to DB
    await prisma.refreshToken.create({
        data: { token: refreshToken, userId: user.id }
    });

    const REFRESH_COOKIE = serialize("refresh_token", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
    });

    const ACCESS_COOKIE = serialize("access_token", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 15, // 15 minutes
        path: "/",
    });


    // 4. Return the user info and the token
    return NextResponse.json({
      message: "Login successful",
      token,
      accessToken,
      refreshToken,
      ACCESS_COOKIE,
      REFRESH_COOKIE,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        name: user.name,
      },
    });
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
