import mongoose from "mongoose";

const SrdSchema = new mongoose.Schema({
  srdNumber: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  status: {
    VMD: { type: String, default: "Pending" },
    CAD: { type: String, default: "Pending" },
    Commercial: { type: String, default: "Pending" },
    MMC: { type: String, default: "Pending" }
  },
  progress: { type: Number, default: 0 },
  vmdFields: Object,
  cadFields: Object,
  commercialFields: Object,
  mmcFields: Object,
  comments: [
    {
      department: String,
      message: String,
      date: { type: Date, default: Date.now }
    }
  ]
});

export default mongoose.models.SRD || mongoose.model("SRD", SrdSchema);
