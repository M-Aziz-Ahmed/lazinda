import { NextResponse } from "next/server";
import dbConnect from "@/lib/connectDb";
import SRD from "@/lib/models/Srd";

export async function GET(request, { params }) {
  await dbConnect();
  const { id } = params;

  try {
    const srd = await SRD.findById(id);
    if (!srd) {
      return NextResponse.json({ message: "SRD not found" }, { status: 404 });
    }
    return NextResponse.json({ srd });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch SRD", error: error.message },
      { status: 500 }
    );
  }
}