import React from "react";
import { Task, UserRole, TaskStatus } from "../types";

interface Props {
  tasks: Task[];
  role: UserRole;
  onCompleteTask: (id: string) => void;
}

const TaskList: React.FC<Props> = ({ tasks, onCompleteTask }) => {
  const activeTasks = tasks.filter(
    (task: any) =>
      task.status !== TaskStatus.COMPLETED &&
      task.status !== "Completed" &&
      task.status !== "completed"
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const overdueTasks = activeTasks.filter((task: any) => {
    if (!task.dueDate) return false;
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);
    return due < today;
  });

  const todayTasks = activeTasks.filter((task: any) => {
    if (!task.dueDate) return false;
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);
    return due.getTime() === today.getTime();
  });

  const upcomingTasks = activeTasks.filter((task: any) => {
    if (!task.dueDate) return true;
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);
    return due > today;
  });

  const renderTaskCard = (task: any) => (
    <div
      key={task._id || task.id}
      className="glass rounded-[2rem] border border-[#06D001]/30 p-6 flex items-center justify-between"
    >
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h3 className="text-white text-xl font-bold">{task.title}</h3>

          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#06D001]/20 text-[#B6FF7A] uppercase">
            {task.priority}
          </span>
        </div>

        <p className="text-slate-300 mb-3">{task.description}</p>

        <div className="text-xs uppercase tracking-wider text-slate-500 flex gap-4 flex-wrap">
          <span>Assigned To: {task.assignedTo}</span>

          {task.leadName && task.leadName.trim() !== "" && (
            <span>Lead: {task.leadName}</span>
          )}

          <span>
            Due:{" "}
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "No due date"}
          </span>
        </div>
      </div>

      <button
        onClick={() => onCompleteTask(task._id || task.id)}
        className="px-6 py-3 rounded-2xl bg-[#06D001] text-white font-bold hover:brightness-110 transition"
      >
        Complete
      </button>
    </div>
  );

  if (activeTasks.length === 0) {
    return (
      <div className="glass rounded-[2rem] border border-white/10 p-10 text-center text-slate-400">
        No tasks assigned. The team is caught up!
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {overdueTasks.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-red-400 mb-4">Overdue</h2>
          <div className="space-y-5">
            {overdueTasks.map(renderTaskCard)}
          </div>
        </div>
      )}

      {todayTasks.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-yellow-400 mb-4">Today</h2>
          <div className="space-y-5">
            {todayTasks.map(renderTaskCard)}
          </div>
        </div>
      )}

      {upcomingTasks.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-green-400 mb-4">Upcoming</h2>
          <div className="space-y-5">
            {upcomingTasks.map(renderTaskCard)}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;