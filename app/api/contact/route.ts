import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, companySize, message } = body;

    // Yahan hum email bhejney ka logic likhte hain
    console.log("New Lead Received:", { name, email, companySize, message });

    // API Response
    return NextResponse.json({
      success: true,
      message: "Sakhidev team has received your inquiry!"
    }, { status: 200 });

  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Something went wrong. Please try again."
    }, { status: 500 });
  }
}