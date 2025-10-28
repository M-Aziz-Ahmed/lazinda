"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const MmcForm = ({ initialData, srdId, currentStatus }) => {
  const router = useRouter();
  const [formData, setFormData] = useState(initialData || {
    trimStock: "",
    orderPlaced: "",
    orderReceived: "",
    materialSentDate: "",
    materialReceivedDate: "",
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
      const res = await fetch(`/api/srd/mmc/${srdId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mmcFields: formData, status }),
      });

      if (!res.ok) {
        throw new Error("Failed to update MMC fields");
      }

      const data = await res.json();
      console.log("MMC fields updated:", data);
      router.refresh(); // Refresh the page to show updated status and progress
    } catch (error) {
      console.error("Error updating MMC fields:", error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>MMC Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="trimStock">Trim Stock</Label>
            <Input id="trimStock" value={formData.trimStock} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="orderPlaced">Order Placed</Label>
            <Input id="orderPlaced" value={formData.orderPlaced} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="orderReceived">Order Received</Label>
            <Input id="orderReceived" value={formData.orderReceived} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="materialSentDate">Material Sent Date</Label>
            <Input type="date" id="materialSentDate" value={formData.materialSentDate} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="materialReceivedDate">Material Received Date</Label>
            <Input type="date" id="materialReceivedDate" value={formData.materialReceivedDate} onChange={handleChange} />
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
            <Button type="submit">Save & Update MMC</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default MmcForm;