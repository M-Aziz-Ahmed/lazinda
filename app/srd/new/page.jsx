import React from "react";
import VmdForm from "@/components/srd/VmdForm";

const NewSrdPage = () => {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Create New SRD (VMD)</h1>
      <VmdForm />
    </div>
  );
};

export default NewSrdPage;