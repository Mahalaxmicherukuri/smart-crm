import React, { useState, useEffect } from "react";
import { UserRole, Task, TaskStatus, LeadPriority } from "./types";

import Layout from "./components/Layout";
import DashboardOverview from "./components/DashboardOverview";
import LeadsPage from "./components/LeadsPage";
import TaskList from "./components/TaskList";
import LeadDetailPanel from "./components/LeadDetailPanel";
import AuthScreen from "./components/AuthScreen";
import CreateTaskModal from "./components/CreateTaskModal";
import CreateLeadModal from "./components/CreateLeadModal";

import { getLeads, getTasks, deleteLead, completeTask } from "./intelligenceService";

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole | null>(
    () => (localStorage.getItem("role") as UserRole | null) || null
  );

  const [isAuthenticated, setIsAuthenticated] = useState(
    () => !!localStorage.getItem("token") && !!localStorage.getItem("role")
  );

  const [activeTab, setActiveTab] = useState("dashboard");
  const [leads, setLeads] = useState<any[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [isCreateTaskModalOpen, setIsCreateTaskModalOpen] = useState(false);
  const [isCreateLeadModalOpen, setIsCreateLeadModalOpen] = useState(false);

  const loadLeads = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const data = await getLeads(token);
      setLeads(data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const data = await getTasks(token);
      setTasks(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadLeads();
      loadTasks();
    }
  }, [isAuthenticated]);

  const handleLogin = (selectedRole: UserRole) => {
    localStorage.setItem("role", selectedRole);
    setRole(selectedRole);
    setIsAuthenticated(true);
    loadLeads();
    loadTasks();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    setIsAuthenticated(false);
    setRole(null);
    setActiveTab("dashboard");
    setLeads([]);
    setTasks([]);
  };

  const handleSaveLead = async (lead: any) => {
    setLeads((prev) => [lead, ...prev]);
    setIsCreateLeadModalOpen(false);
    await loadLeads();
  };

  const handleDeleteLead = async (leadId: string) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    await deleteLead(token, leadId);
    setLeads((prev) => prev.filter((l) => l._id !== leadId));
  };

  const handleSaveTask = () => {
    setIsCreateTaskModalOpen(false);
    loadTasks();
  };

  const handleCompleteTask = async (id: string) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      await completeTask(token, id);
      await loadTasks();
    } catch (error) {
      console.error(error);
      alert("Failed to complete task");
    }
  };

  if (!isAuthenticated) return <AuthScreen onLogin={handleLogin} />;

  const userRole = role as UserRole;

  return (
    <Layout
      role={userRole}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onLogout={handleLogout}
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-white">
          Welcome back,{" "}
          {localStorage.getItem("name") &&
          localStorage.getItem("name") !== "undefined"
            ? localStorage.getItem("name")
            : "User"}
          .
        </h2>

        <div className="flex gap-3">
          {activeTab === "tasks" && userRole === "admin" && (
            <button
              onClick={() => setIsCreateTaskModalOpen(true)}
              className="px-6 py-2 rounded-xl primary-gradient text-sm font-bold text-white"
            >
              Assign New Task
            </button>
          )}

          {userRole === "admin" && activeTab !== "leads" && (
            <button
              onClick={() => setIsCreateLeadModalOpen(true)}
              className="px-6 py-2 rounded-xl primary-gradient text-sm font-bold text-white"
            >
              Create Lead
            </button>
          )}
        </div>
      </div>

      {activeTab === "dashboard" && <DashboardOverview leads={leads} />}

      {activeTab === "leads" && (
        <LeadsPage
          leads={leads}
          role={userRole}
          onDeleteLead={handleDeleteLead}
          onSelectLead={setSelectedLead}
          onOpenCreateLead={() => setIsCreateLeadModalOpen(true)}
        />
      )}

      {activeTab === "tasks" && (
        <TaskList
          tasks={tasks}
          role={userRole}
          onCompleteTask={handleCompleteTask}
        />
      )}

      {selectedLead && (
        <LeadDetailPanel
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
        />
      )}

      <CreateLeadModal
        isOpen={isCreateLeadModalOpen}
        onClose={() => setIsCreateLeadModalOpen(false)}
        onCreateLead={handleSaveLead}
      />

      {isCreateTaskModalOpen && (
        <CreateTaskModal
          onClose={() => setIsCreateTaskModalOpen(false)}
          leads={leads}
        />
      )}
    </Layout>
  );
};

export default App;
 


















