import { NextResponse } from "next/server";
import dbConnect from "@/lib/connectDb";
import SRD from "@/lib/models/Srd";

export async function POST(request) {
  await dbConnect();
  const data = await request.json();
  
  const {
    vmdFields
  } = data;

  const srdNumber = `SRD-${Date.now()}`;

  const newSrd = new SRD({
    srdNumber,
    vmdFields,
    status: {
      VMD: "Done",
      CAD: "Pending",
      Commercial: "Pending",
      MMC: "Pending",
    },
    progress: 25,
  });

  try {
    await newSrd.save();
    // Mock notification
    console.log("New SRD Created by VMD. Notifying all departments.");
    return NextResponse.json({
      message: "SRD created successfully",
      srd: newSrd
    }, {
      status: 201
    });
  } catch (error) {
    return NextResponse.json({
      message: "Failed to create SRD",
      error: error.message
    }, {
      status: 500
    });
  }
}

export async function GET() {
  await dbConnect();
  try {
    const srds = await SRD.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ srds });
  } catch (error) {
    return NextResponse.json({
      message: "Failed to fetch SRDs",
      error: error.message
    }, {
      status: 500
    });
  }
}