import { NextResponse } from "next/server";
import dbConnect from "@/lib/connectDb";
import SRD from "@/lib/models/Srd";

// Helper function to calculate progress
const calculateProgress = (status) => {
  const departmentStatuses = Object.values(status);
  const completedDepartments = departmentStatuses.filter(
    (s) => s === "Done" || s === "Approved"
  ).length;
  return (completedDepartments / departmentStatuses.length) * 100;
};

export async function PUT(request, { params }) {
  await dbConnect();
  const { id } = params;
  const { status: newStatus } = await request.json();

  try {
    const srd = await SRD.findById(id);

    if (!srd) {
      return NextResponse.json({ message: "SRD not found" }, { status: 404 });
    }

    srd.status = { ...srd.status.toObject(), ...newStatus };
    srd.progress = calculateProgress(srd.status.toObject());
    srd.updatedAt = Date.now();

    await srd.save();

    // Mock notification
    console.log(`SRD ${srd.srdNumber} status updated collectively.`);
    if (srd.progress === 100) {
      console.log(`Notification: All departments approved - SRD ${srd.srdNumber} Ready for Dispatch`);
    }

    return NextResponse.json({ message: "Status updated successfully", srd });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update status", error: error.message },
      { status: 500 }
    );
  }
}