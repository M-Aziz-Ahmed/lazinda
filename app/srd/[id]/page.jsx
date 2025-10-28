import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VmdForm from "@/components/srd/VmdForm";
import CadForm from "@/components/srd/CadForm";
import CommercialForm from "@/components/srd/CommercialForm";
import MmcForm from "@/components/srd/MmcForm";

const SrdDetailPage = async ({ params }) => {
  const { id } = params;
  let srd = null;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/srd/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error("Failed to fetch SRD");
    }
    const data = await res.json();
    srd = data.srd;
  } catch (error) {
    console.error("Error fetching SRD:", error);
  }

  if (!srd) {
    return <div className="container mx-auto py-10">SRD Not Found</div>;
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">SRD Details: {srd.srdNumber}</h1>
      <Tabs defaultValue="vmd" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="vmd">VMD</TabsTrigger>
          <TabsTrigger value="cad">CAD</TabsTrigger>
          <TabsTrigger value="commercial">Commercial</TabsTrigger>
          <TabsTrigger value="mmc">MMC</TabsTrigger>
        </TabsList>
        <TabsContent value="vmd">
          <VmdForm initialData={srd.vmdFields} srdId={id} readOnly />
        </TabsContent>
        <TabsContent value="cad">
          <CadForm initialData={srd.cadFields} srdId={id} currentStatus={srd.status.CAD} />
        </TabsContent>
        <TabsContent value="commercial">
          <CommercialForm initialData={srd.commercialFields} srdId={id} currentStatus={srd.status.Commercial} />
        </TabsContent>
        <TabsContent value="mmc">
          <MmcForm initialData={srd.mmcFields} srdId={id} currentStatus={srd.status.MMC} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SrdDetailPage;