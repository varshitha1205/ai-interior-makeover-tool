import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { imageUrl } = await req.json();
    
    if (!imageUrl) {
      return NextResponse.json({ error: "Image URL is required" }, { status: 400 });
    }

    const response = await fetch(imageUrl);
    
    if (!response.ok) {
      throw new Error('Failed to fetch image');
    }

    const imageBuffer = await response.arrayBuffer();
    
    return new NextResponse(imageBuffer, {
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': 'attachment; filename="ai-room-design.png"',
      },
    });
  } catch (error) {
    console.error('Download error:', error);
    return NextResponse.json({ error: "Failed to download image" }, { status: 500 });
  }
}