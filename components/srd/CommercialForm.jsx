"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const CommercialForm = ({ initialData, srdId, currentStatus }) => {
  const router = useRouter();
  const [formData, setFormData] = useState(initialData || {
    trimsBeforeWash: "",
    trimsAfterWash: "",
    orderPlacedDate: "",
    orderReceivedDate: "",
    fabricStock: "",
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
      const res = await fetch(`/api/srd/commercial/${srdId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ commercialFields: formData, status }),
      });

      if (!res.ok) {
        throw new Error("Failed to update Commercial fields");
      }

      const data = await res.json();
      console.log("Commercial fields updated:", data);
      router.refresh(); // Refresh the page to show updated status and progress
    } catch (error) {
      console.error("Error updating Commercial fields:", error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Commercial Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="trimsBeforeWash">Trims Before Wash</Label>
            <Textarea id="trimsBeforeWash" value={formData.trimsBeforeWash} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="trimsAfterWash">Trims After Wash</Label>
            <Textarea id="trimsAfterWash" value={formData.trimsAfterWash} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="orderPlacedDate">Order Placed Date</Label>
            <Input type="date" id="orderPlacedDate" value={formData.orderPlacedDate} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="orderReceivedDate">Order Received Date</Label>
            <Input type="date" id="orderReceivedDate" value={formData.orderReceivedDate} onChange={handleChange} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fabricStock">Fabric Stock</Label>
            <Input id="fabricStock" value={formData.fabricStock} onChange={handleChange} />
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
            <Button type="submit">Save & Update Commercial</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default CommercialForm;