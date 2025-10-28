import { NextResponse } from "next/server";
import { updateSrdDepartment } from "@/lib/updateSrd";

export async function PUT(request, { params }) {
  const { id } = params;
  const { commercialFields, status } = await request.json();

  try {
    const updatedSrd = await updateSrdDepartment(id, "Commercial", commercialFields, status);
    return NextResponse.json({ message: "Commercial updated successfully", srd: updatedSrd });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}