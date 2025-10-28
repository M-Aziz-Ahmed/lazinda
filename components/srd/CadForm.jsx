"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const CadForm = ({ initialData, srdId, currentStatus }) => {
  const router = useRouter();
  const [formData, setFormData] = useState(initialData || {
    fabricCode: "",
    fabricAvailability: "",
    rollNo: "",
    shrinkage: "",
    width: "",
    consumption: "",
  });
  const [status, setStatus] = useState(currentStatus);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
    if (currentStatus) {
      setStatus(currentStatus);
    }
  }, [initialData, currentStatus]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleStatusChange = (value) => {
    setStatus(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/srd/cad/${srdId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cadFields: formData, status }),
      });

      if (!res.ok) {
        throw new Error("Failed to update CAD fields");
      }

      const data = await res.json();
      console.log("CAD fields updated:", data);
      router.refresh(); // Refresh the page to show updated status and progress
    } catch (error) {
      console.error("Error updating CAD fields:", error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>CAD Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fabricCode">Fabric Code</Label>
            <Input id="fabricCode" value={formData.fabricCode} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fabricAvailability">Fabric Availability</Label>
            <Input id="fabricAvailability" value={formData.fabricAvailability} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rollNo">Roll No</Label>
            <Input id="rollNo" value={formData.rollNo} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="shrinkage">Shrinkage</Label>
            <Input id="shrinkage" value={formData.shrinkage} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="width">Width</Label>
            <Input id="width" value={formData.width} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="consumption">Consumption</Label>
            <Input id="consumption" value={formData.consumption} onChange={handleChange} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select onValueChange={handleStatusChange} value={status}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Missing Info">Missing Info</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-2">
            <Button type="submit">Save & Update CAD</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default CadForm;