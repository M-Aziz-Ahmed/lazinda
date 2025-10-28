import React from "react";
import SrdTable from "@/components/srd/SrdTable";

const DashboardPage = async () => {
  let srds = [];
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/srd`, {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error("Failed to fetch SRDs");
    }
    const data = await res.json();
    srds = data.srds;
  } catch (error) {
    console.error("Error fetching SRDs:", error);
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">SRD Dashboard</h1>
      <SrdTable srds={srds} />
    </div>
  );
};

export default DashboardPage;