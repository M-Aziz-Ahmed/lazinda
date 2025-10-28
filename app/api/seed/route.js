import { NextResponse } from "next/server";
import dbConnect from "@/lib/connectDb";
import SRD from "@/lib/models/Srd";

export async function GET(request) {
  await dbConnect();

  try {
    await SRD.deleteMany({}); // Clear existing SRDs

    const dummySrds = [
      {
        srdNumber: "SRD-001",
        vmdFields: {
          sampleRequestDate: "2023-01-01",
          targetDispatchDate: "2023-01-15",
          sampleType: "T-Shirt",
          refNo: "REF-001",
          buyerInfo: "Buyer A",
          fit: "Regular",
          washColor: "Blue",
          washComments: "Light wash",
          sampleSize: "M",
          quantity: "10",
          garmentConstruction: "Standard",
          flyDetails: "N/A",
          flyOpeningLength: "N/A",
          loopLengthQty: "N/A",
          loopFusing: "N/A",
          wbFusing: "N/A",
          yokeAttachment: "N/A",
          backRiseAttachment: "N/A",
          inseamAttachment: "N/A",
          fabricCode: "FAB-001",
          fabricType: "Cotton",
          color: "Blue",
          supplier: "Supplier X",
          secondaryFabric: "N/A",
          availability: "available",
          addOns: "Print",
          beforeWashTrims: "Label",
          afterWashTrims: "Tag",
          embellishments: "Embroidery",
        },
        status: {
          VMD: "Done",
          CAD: "Pending",
          Commercial: "Pending",
          MMC: "Pending",
        },
        progress: 25,
      },
      {
        srdNumber: "SRD-002",
        vmdFields: {
          sampleRequestDate: "2023-01-05",
          targetDispatchDate: "2023-01-20",
          sampleType: "Jeans",
          refNo: "REF-002",
          buyerInfo: "Buyer B",
          fit: "Slim",
          washColor: "Black",
          washComments: "Heavy wash",
          sampleSize: "L",
          quantity: "5",
          garmentConstruction: "5-pocket",
          flyDetails: "Zipper",
          flyOpeningLength: "15cm",
          loopLengthQty: "5cm x 5",
          loopFusing: "Yes",
          wbFusing: "Yes",
          yokeAttachment: "Curved",
          backRiseAttachment: "Standard",
          inseamAttachment: "Flat felled",
          fabricCode: "FAB-002",
          fabricType: "Denim",
          color: "Black",
          supplier: "Supplier Y",
          secondaryFabric: "N/A",
          availability: "not-available",
          addOns: "Rips",
          beforeWashTrims: "Button",
          afterWashTrims: "Rivet",
          embellishments: "Patch",
        },
        status: {
          VMD: "Done",
          CAD: "Missing Info",
          Commercial: "Pending",
          MMC: "Pending",
        },
        progress: 25,
      },
      {
        srdNumber: "SRD-003",
        vmdFields: {
          sampleRequestDate: "2023-01-10",
          targetDispatchDate: "2023-01-25",
          sampleType: "Jacket",
          refNo: "REF-003",
          buyerInfo: "Buyer C",
          fit: "Oversized",
          washColor: "Green",
          washComments: "No wash",
          sampleSize: "S",
          quantity: "3",
          garmentConstruction: "Bomber",
          flyDetails: "N/A",
          flyOpeningLength: "N/A",
          loopLengthQty: "N/A",
          loopFusing: "N/A",
          wbFusing: "N/A",
          yokeAttachment: "N/A",
          backRiseAttachment: "N/A",
          inseamAttachment: "N/A",
          fabricCode: "FAB-003",
          fabricType: "Nylon",
          color: "Green",
          supplier: "Supplier Z",
          secondaryFabric: "N/A",
          availability: "available",
          addOns: "Hood",
          beforeWashTrims: "Zipper",
          afterWashTrims: "Drawstring",
          embellishments: "N/A",
        },
        status: {
          VMD: "Done",
          CAD: "Approved",
          Commercial: "Pending",
          MMC: "Pending",
        },
        progress: 50,
      },
    ];

    await SRD.insertMany(dummySrds);

    return NextResponse.json(
      { message: "Dummy SRDs seeded successfully" },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to seed dummy SRDs", error: error.message },
      { status: 500 }
    );
  }
}
