"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const VmdForm = ({ initialData, srdId, readOnly }) => {
  const router = useRouter();
  const [formData, setFormData] = useState(initialData || {
    sampleRequestDate: "",
    targetDispatchDate: "",
    sampleType: "",
    refNo: "",
    buyerInfo: "",
    fit: "",
    washColor: "",
    washComments: "",
    sampleSize: "",
    quantity: "",
    garmentConstruction: "",
    flyDetails: "",
    flyOpeningLength: "",
    loopLengthQty: "",
    loopFusing: "",
    wbFusing: "",
    yokeAttachment: "",
    backRiseAttachment: "",
    inseamAttachment: "",
    fabricCode: "",
    fabricType: "",
    color: "",
    supplier: "",
    secondaryFabric: "",
    availability: "",
    addOns: "",
    beforeWashTrims: "",
    afterWashTrims: "",
    embellishments: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSelectChange = (id, value) => {
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // This form is read-only on the detail page, so no submission logic here for updates
    // The creation logic is in app/srd/new/page.jsx
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>VMD Sample Request Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Sample Request Details */}
          <div className="space-y-2">
            <Label htmlFor="sampleRequestDate">Sample Request Date</Label>
            <Input type="date" id="sampleRequestDate" value={formData.sampleRequestDate} onChange={handleChange} required disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="targetDispatchDate">Target Dispatch Date</Label>
            <Input type="date" id="targetDispatchDate" value={formData.targetDispatchDate} onChange={handleChange} required disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sampleType">Sample Type</Label>
            <Input id="sampleType" value={formData.sampleType} onChange={handleChange} required disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="refNo">Ref No</Label>
            <Input id="refNo" value={formData.refNo} onChange={handleChange} required disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="buyerInfo">Buyer Info</Label>
            <Input id="buyerInfo" value={formData.buyerInfo} onChange={handleChange} required disabled={readOnly} />
          </div>

          {/* Garment Construction */}
          <div className="space-y-2">
            <Label htmlFor="fit">Fit</Label>
            <Input id="fit" value={formData.fit} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="washColor">Wash Color</Label>
            <Input id="washColor" value={formData.washColor} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="washComments">Wash Comments</Label>
            <Textarea id="washComments" value={formData.washComments} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sampleSize">Sample Size</Label>
            <Input id="sampleSize" value={formData.sampleSize} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input type="number" id="quantity" value={formData.quantity} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="garmentConstruction">Garment Construction</Label>
            <Textarea id="garmentConstruction" value={formData.garmentConstruction} onChange={handleChange} disabled={readOnly} />
          </div>

          {/* Fly Details */}
          <div className="space-y-2">
            <Label htmlFor="flyDetails">Fly Details</Label>
            <Input id="flyDetails" value={formData.flyDetails} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="flyOpeningLength">Fly Opening Length</Label>
            <Input id="flyOpeningLength" value={formData.flyOpeningLength} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="loopLengthQty">Loop Length & Qty</Label>
            <Input id="loopLengthQty" value={formData.loopLengthQty} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="loopFusing">Loop Fusing</Label>
            <Input id="loopFusing" value={formData.loopFusing} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="wbFusing">WB Fusing</Label>
            <Input id="wbFusing" value={formData.wbFusing} onChange={handleChange} disabled={readOnly} />
          </div>

          {/* Yoke, Back Rise, Inseam Attachment */}
          <div className="space-y-2">
            <Label htmlFor="yokeAttachment">Yoke Attachment</Label>
            <Input id="yokeAttachment" value={formData.yokeAttachment} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="backRiseAttachment">Back Rise Attachment</Label>
            <Input id="backRiseAttachment" value={formData.backRiseAttachment} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="inseamAttachment">Inseam Attachment</Label>
            <Input id="inseamAttachment" value={formData.inseamAttachment} onChange={handleChange} disabled={readOnly} />
          </div>

          {/* Fabric Info */}
          <div className="space-y-2">
            <Label htmlFor="fabricCode">Fabric Code</Label>
            <Input id="fabricCode" value={formData.fabricCode} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fabricType">Fabric Type</Label>
            <Input id="fabricType" value={formData.fabricType} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="color">Color</Label>
            <Input id="color" value={formData.color} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="supplier">Supplier</Label>
            <Input id="supplier" value={formData.supplier} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="secondaryFabric">Secondary Fabric</Label>
            <Input id="secondaryFabric" value={formData.secondaryFabric} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="availability">Availability</Label>
            <Select onValueChange={(value) => handleSelectChange("availability", value)} value={formData.availability} disabled={readOnly}>
              <SelectTrigger>
                <SelectValue placeholder="Select availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="not-available">Not Available</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Add-ons, Trims, Embellishments */}
          <div className="space-y-2">
            <Label htmlFor="addOns">Add-ons</Label>
            <Textarea id="addOns" value={formData.addOns} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="beforeWashTrims">Before Wash Trims</Label>
            <Textarea id="beforeWashTrims" value={formData.beforeWashTrims} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="afterWashTrims">After Wash Trims</Label>
            <Textarea id="afterWashTrims" value={formData.afterWashTrims} onChange={handleChange} disabled={readOnly} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="embellishments">Embellishments</Label>
            <Textarea id="embellishments" value={formData.embellishments} onChange={handleChange} disabled={readOnly} />
          </div>

          {!readOnly && (
            <div className="md:col-span-2">
              <Button type="submit">Create SRD</Button>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
};

export default VmdForm;
