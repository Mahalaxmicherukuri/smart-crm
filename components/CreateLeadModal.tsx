import React, { useState } from "react";
import { createLead } from "../intelligenceService";

interface CreateLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateLead: (lead: any) => void;
}

const CreateLeadModal: React.FC<CreateLeadModalProps> = ({
  isOpen,
  onClose,
  onCreateLead,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [value, setValue] = useState(0);
  const [priority, setPriority] = useState("medium");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Token not found. Please login again.");
        return;
      }

      setLoading(true);

      const leadData = {
        name,
        email,
        phone,
        value: Number(value),
        priority,
      };

      const savedLead = await createLead(token, leadData);

      onCreateLead(savedLead);

      setName("");
      setEmail("");
      setPhone("");
      setValue(0);
      setPriority("medium");
      onClose();
    } catch (error: any) {
      console.log("CREATE LEAD ERROR:", error);
      alert(error?.message || "Failed to create lead");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-[#0b0b0b] p-8 shadow-2xl">
        <h2 className="mb-6 text-3xl font-bold text-green-500">
          Create New Lead
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Customer Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-gray-700 bg-[#1a1a1a] px-4 py-4 text-white outline-none placeholder:text-gray-400 focus:border-green-500"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-gray-700 bg-[#1a1a1a] px-4 py-4 text-white outline-none placeholder:text-gray-400 focus:border-green-500"
            required
          />

          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-gray-700 bg-[#1a1a1a] px-4 py-4 text-white outline-none placeholder:text-gray-400 focus:border-green-500"
            required
          />

          <input
            type="number"
            placeholder="Lead Value"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full rounded-xl border border-gray-700 bg-[#1a1a1a] px-4 py-4 text-white outline-none placeholder:text-gray-400 focus:border-green-500"
            required
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full rounded-xl border border-gray-700 bg-[#111827] px-4 py-4 text-white outline-none focus:border-green-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-700 bg-[#1a1a1a] px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400 disabled:opacity-60"
              disabled={loading}
            >
              {loading ? "Saving..." : "Create Lead"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateLeadModal;
        