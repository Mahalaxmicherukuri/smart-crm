const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
{
title: {
type: String,
required: true
},

description: {
type: String,
default: ""
},

assignedTo: {
type: String,
required: true
},

leadId: {
type: mongoose.Schema.Types.ObjectId,
ref: "Lead",
default: null
},

leadName: {   // ✅ ADD THIS
type: String,
default: ""
},

priority: {
type: String,
enum: ["low", "medium", "high", "urgent"],
default: "medium"
},

dueDate: {
type: Date,
required: true
},

status: {
type: String,
enum: ["pending", "completed"],
default: "pending"
},

companyId: {
type: String,
default: "default-company"
}

},
{ timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);