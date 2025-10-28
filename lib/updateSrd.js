import SRD from "@/lib/models/Srd";
import dbConnect from "@/lib/connectDb";

// Helper function to calculate progress
const calculateProgress = (status) => {
  const departmentStatuses = Object.values(status);
  const completedDepartments = departmentStatuses.filter(
    (s) => s === "Done" || s === "Approved"
  ).length;
  return (completedDepartments / departmentStatuses.length) * 100;
};

export const updateSrdDepartment = async (id, department, fields, statusUpdate) => {
  await dbConnect();

  try {
    const srd = await SRD.findById(id);

    if (!srd) {
      throw new Error("SRD not found");
    }

    // Update fields and status
    srd[`${department.toLowerCase()}Fields`] = fields;
    srd.status[department] = statusUpdate;
    srd.updatedAt = Date.now();

    // Recalculate progress
    srd.progress = calculateProgress(srd.status.toObject());

    await srd.save();

    // Mock notification
    console.log(
      `${department} updated SRD ${srd.srdNumber}. Status: ${statusUpdate}`
    );
    if (statusUpdate === "Missing Info") {
      console.log(`Notification: ${department} flagged missing info for SRD ${srd.srdNumber}`);
    }

    return srd;
  } catch (error) {
    throw new Error(`Failed to update ${department}: ${error.message}`);
  }
};
