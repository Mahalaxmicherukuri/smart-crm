import React from "react";

interface Lead {
  _id?: string;
  name?: string;
  email?: string;
  phone?: string;
  priority?: string;
  status?: string;
}

interface Props {
  leads: Lead[];
  role: string;
  onDeleteLead: (id: string) => void;
  onSelectLead: (lead: Lead) => void;
  onOpenCreateLead: () => void;
}

const LeadsPage: React.FC<Props> = ({
  leads,
  role,
  onDeleteLead,
  onSelectLead,
  onOpenCreateLead,
}) => {
  return (
    <div className="relative z-20">
      <div className="flex justify-between items-center mb-6 relative z-30">
        <h2 className="text-2xl font-bold text-white">Leads</h2>

        {role === "admin" && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onOpenCreateLead();
            }}
            className="px-6 py-2 rounded-xl primary-gradient text-sm font-bold text-white cursor-pointer relative z-50 pointer-events-auto"
            style={{ pointerEvents: "auto" }}
          >
            Create Lead
          </button>
        )}
      </div>

      <div className="glass rounded-2xl border border-white/5 overflow-hidden relative z-10">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                  Email
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                  Phone
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                  Priority
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-6 text-slate-400">
                    No leads available
                  </td>
                </tr>
              ) : (
                leads.map((lead, index) => (
                  <tr
                    key={lead._id || index}
                    className="border-b border-white/5 hover:bg-white/5 transition"
                  >
                    <td className="px-6 py-4 text-white">{lead.name}</td>
                    <td className="px-6 py-4 text-slate-300">{lead.email}</td>
                    <td className="px-6 py-4 text-slate-300">{lead.phone}</td>
                    <td className="px-6 py-4 text-slate-300">{lead.priority}</td>
                    <td className="px-6 py-4 text-slate-300">{lead.status}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectLead(lead)}
                          className="px-3 py-1 rounded-lg bg-white/10 text-white hover:bg-white/20 transition"
                        >
                          View
                        </button>

                        {role === "admin" && lead._id && (
                          <button
                            type="button"
                            onClick={() => onDeleteLead(lead._id!)}
                            className="px-3 py-1 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LeadsPage;