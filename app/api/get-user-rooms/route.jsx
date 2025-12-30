import { db } from "@/config/db";
import { AiGeneratedImage } from "@/config/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { userEmail } = await req.json();
    
    if (!userEmail) {
      return NextResponse.json({ error: "User email is required" }, { status: 400 });
    }

    const result = await db.select().from(AiGeneratedImage)
      .where(eq(AiGeneratedImage.userEmail, userEmail));
    
    return NextResponse.json({ rooms: result });
  } catch (error) {
    console.error('Error fetching user rooms:', error);
    return NextResponse.json({ error: "Failed to fetch rooms" }, { status: 500 });
  }
}