import React, { useState } from "react";
import { createTask } from "../intelligenceService";

interface CreateTaskModalProps {
  onClose: () => void;
  leads: any[];
}

const CreateTaskModal: React.FC<CreateTaskModalProps> = ({ onClose, leads }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("Alex Rivera");
  const [dueDate, setDueDate] = useState("");
  const [leadName, setLeadName] = useState("");
  const [leadId, setLeadId] = useState("");

  const handleLeadChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    setLeadId(selectedId);

    const selectedLead = leads.find((lead: any) => lead._id === selectedId);
    setLeadName(selectedLead ? selectedLead.name : "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Token not found. Please login again.");
        return;
      }

      const taskData = {
        title,
        description,
        assignedTo,
        dueDate,
        leadId: leadId || null,
        leadName,
        status: "Pending",
      };

      console.log("Sending task data:", taskData);

      await createTask(token, taskData);
      alert("Task created successfully");

      onClose();
      window.location.reload();
    } catch (error: any) {
      console.log("CREATE TASK ERROR:", error);
      alert(error?.message || "Failed to create task");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#07090d] p-6 shadow-2xl">
        <h2 className="mb-6 text-2xl font-bold text-[#06D001]">
          Assign New Task
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-gray-400 uppercase">Title</label>
            <input
              type="text"
              placeholder="e.g. Follow up on quote"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-gray-700 bg-[#0d1117] px-4 py-3 text-white outline-none focus:border-[#06D001]"
              required
            />
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">Description</label>
            <textarea
              placeholder="Details about the task..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-gray-700 bg-[#0d1117] px-4 py-3 text-white outline-none focus:border-[#06D001]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 uppercase">Assign To</label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="w-full rounded-xl border border-gray-700 bg-[#0d1117] px-4 py-3 text-white outline-none focus:border-[#06D001]"
              >
                <option value="Alex Rivera">Alex Rivera</option>
                <option value="Jordan Smith">Jordan Smith</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-400 uppercase">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-xl border border-gray-700 bg-[#0d1117] px-4 py-3 text-white outline-none focus:border-[#06D001]"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">
              Associate Lead (Optional)
            </label>
            <select
              value={leadId}
              onChange={handleLeadChange}
              className="w-full rounded-xl border border-gray-700 bg-[#0d1117] px-4 py-3 text-white outline-none focus:border-[#06D001]"
            >
              <option value="">Select Lead</option>
              {leads.map((lead: any) => (
                <option key={lead._id} value={lead._id}>
                  {lead.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-700 px-5 py-2 text-white hover:bg-gray-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[#06D001] px-5 py-2 font-semibold text-black hover:brightness-110"
            >
              Assign Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTaskModal;