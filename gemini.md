Here’s the final, enhanced version — just copy-paste this prompt 👇

Prompt:

Build a Sample Request and Development Tracking System (SRD Workflow) using Next.js (App Router), JavaScript, and ShadCN UI.

The system tracks the progress of sample requests across multiple departments (VMD → CAD → Commercial → MMC) with notifications and real-time progress tracking.

🧩 Core Features

Frontend: Next.js (JavaScript) + ShadCN UI

Backend: Next.js API routes (REST API style)

Database: MongoDB (Mongoose models)

UI Library: ShadCN components (Tabs, Forms, Progress, Table, Toasts)

🧠 Workflow

VMD Department creates a new SRD by filling fields such as:

Sample Request Date, Target Dispatch Date, Sample Type, Ref No, Buyer Info

Garment Construction, Fly Details, Fabric Info, Trims, and Embellishments

When VMD submits the SRD:

The backend saves it and initializes statuses:
{ VMD: "Done", CAD: "Pending", Commercial: "Pending", MMC: "Pending" }

Notifications are sent to all departments (mock notification API or toast).

CAD Department fills:

Fabric code, fabric availability, roll no, shrinkage, width, consumption

If all materials available → mark Approved

If missing → mark Missing Info and flag SRD

Commercial Department fills:

Trims before/after wash, order placed, order received dates, fabric stock

Updates status (Pending / Done / Missing Info)

MMC Department tracks:

Trim stock, order placed/received, material sent/received dates

Updates final status (Approved / Missing Info)

🧾 Database Model (MongoDB)
{
  srdNumber: String,
  createdAt: Date,
  updatedAt: Date,
  status: {
    VMD: String, // Done / Pending / Missing Info
    CAD: String,
    Commercial: String,
    MMC: String
  },
  progress: Number, // percentage
  vmdFields: { ... },
  cadFields: { ... },
  commercialFields: { ... },
  mmcFields: { ... },
  comments: [{ department: String, message: String, date: Date }]
}

🧰 API Endpoints

POST /api/srd → Create SRD (VMD only)

GET /api/srd → List all SRDs

GET /api/srd/[id] → Get SRD by ID

PUT /api/srd/vmd/[id] → Update VMD fields

PUT /api/srd/cad/[id] → Update CAD fields

PUT /api/srd/commercial/[id] → Update Commercial fields

PUT /api/srd/mmc/[id] → Update MMC fields

PUT /api/srd/status/[id] → Update status + progress

Each endpoint should update progress automatically and trigger notifications (mock or console).

🎨 Frontend UI

Dashboard Page: Table of all SRDs with department statuses and progress bar

New SRD Page (VMD Form): Form for all initial VMD fields

SRD Detail Page: Tabs for each department (VMD / CAD / Commercial / MMC)

Notifications Panel: Shows alerts when new SRDs or flags are triggered

Status Badges: Color-coded (Green = Done, Yellow = Pending, Red = Missing Info)

Use ShadCN UI components for forms, tables, and progress.
Keep the entire code in JavaScript, not TypeScript.
Make the code modular and clean (frontend focus, API stubs OK for now).

Would you like me to include Socket.io (for real-time updates) or keep it notification-based (polling + toasts) for now?
That choice changes how we structure the backend updates and live progress refresh.

You said:
now write me a complete prompt from stop to end for gemini cli
ChatGPT said:

Perfect 🔥 — here’s a complete, end-to-end prompt you can copy directly into Gemini CLI to generate your entire Sample Request & Development Tracking System (SRD) project.

It’s optimized for Next.js (App Router), JavaScript, ShadCN UI, and includes frontend + API routes, notifications, and status tracking — all designed for modular growth later (like adding Socket.io or email alerts).

🚀 Prompt for Gemini CLI

You are an expert Next.js full-stack developer.
Build a Sample Request and Development Tracking System (SRD) — a multi-department workflow app that allows tracking, updating, and managing sample requests across VMD, CAD, Commercial, and MMC departments.

The main goal is to make it easy for all departments to collaborate on sample development and track every stage’s progress visually.

🧱 Technology Stack

Framework: Next.js (App Router)

Language: JavaScript (not TypeScript)

UI Library: ShadCN UI + TailwindCSS

Database: MongoDB (via Mongoose)

API Layer: Next.js API Routes

Auth: Use existing session or JWT (mock if needed)

Notifications: Toasts or in-app alerts (mock for now)

🧭 Overall Flow

VMD Department starts by creating a new Sample Request Document (SRD).

Once submitted, notifications are automatically sent to CAD, Commercial, and MMC departments.

Each department fills its respective data and updates its status:

✅ Approved — all materials or data available.

⚠️ Missing Info — flags the SRD for correction.

The system updates the progress dynamically (e.g., 25%, 50%, 75%, 100%) based on completed departments.

A dashboard displays all SRDs, their department statuses, and overall completion progress.

VMD and Admin can see real-time status changes and notifications.

🧩 Frontend Pages
1️⃣ /dashboard

Displays all SRDs in a table.

Columns: SRD No., Buyer, Sample Type, Created Date, VMD Status, CAD Status, Commercial Status, MMC Status, and Progress Bar.

Each status shown as a color-coded badge:

🟢 Approved / Done

🟡 Pending

🔴 Missing Info

A “View Details” button opens a detailed SRD page.

2️⃣ /srd/new

Form for VMD Department to create a new SRD.

Fields include:

Sample Request Date, Target Dispatch Date, Sample Type, Ref No, Buyer Info

Fit, Wash Color, Wash Comments, Sample Size, Quantity, Garment Construction

Fly Details, Fly Opening Length, Loop Length & Qty, Loop Fusing, WB Fusing

Yoke Attachment, Back Rise Attachment, Inseam Attachment

Fabric Code, Fabric Type, Color, Supplier, Secondary Fabric, Availability

Add-ons, Before Wash Trims, After Wash Trims, Embellishments

On submit → calls /api/srd to create SRD, sets:

status: {
  VMD: "Done",
  CAD: "Pending",
  Commercial: "Pending",
  MMC: "Pending"
},
progress: 25


Sends mock toast notifications to other departments.

3️⃣ /srd/[id]

Shows full SRD details divided into tabs:

VMD Tab: Read-only for VMD’s initial form data.

CAD Tab: Editable form for CAD department.

Commercial Tab: Editable form for Commercial department.

MMC Tab: Editable form for MMC department.

Each tab has:

Editable inputs for that department.

Status selector (Approved / Missing Info / Pending).

“Save & Update” button that calls /api/srd/[department]/[id].

Auto updates progress when saved.

4️⃣ Notifications / Alerts

Toast messages using ShadCN:

"New SRD Created by VMD"

"CAD flagged missing info"

"All departments approved — ready for dispatch"

🧰 API Routes

POST /api/srd → Create new SRD (VMD)

GET /api/srd → Fetch all SRDs

GET /api/srd/[id] → Fetch SRD by ID

PUT /api/srd/vmd/[id] → Update VMD fields

PUT /api/srd/cad/[id] → Update CAD fields + status + progress

PUT /api/srd/commercial/[id] → Update Commercial fields + status + progress

PUT /api/srd/mmc/[id] → Update MMC fields + status + progress

PUT /api/srd/status/[id] → Update department statuses collectively

Each update endpoint should:

Automatically recalculate progress:

const progress = (completedDepartments / totalDepartments) * 100;


Trigger mock notification logs (e.g. console.log or toast message).

🧾 Database Model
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

🎨 UI Details

Use ShadCN UI components:

Card, Tabs, Input, Textarea, Select, Progress, Badge, Table, Toast

Tabs for departments.

Progress bar updates visually as departments approve.

Comments section under each department tab.

Responsive design (mobile → stacked layout).

🔔 Notifications Logic

When new SRD is created → toast for all departments

When a department flags missing info → toast for VMD

When all statuses = "Approved" → toast for Admin “SRD Ready for Dispatch”

🧠 Extra Notes

Focus on frontend UI and clean API structure.

Include dummy notification logic (e.g., toast messages, no real email).

Use mock user roles (VMD, CAD, Commercial, MMC) — hardcoded for now.

Keep all code in JavaScript, not TypeScript.

Ensure all pages are inside the app/ directory using the Next.js App Router.

✅ Deliverables:

Complete folder structure

All required UI pages and components

Mongoose model for SRD

Fully defined API endpoints

Working progress and notification logic

Clean and consistent ShadCN UI styling

💡 Goal: Create a production-ready base project for the Sample Request & Development Tracking System that can later be extended with real-time WebSocket notifications, authentication, and file uploads.