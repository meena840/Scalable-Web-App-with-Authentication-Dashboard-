import React from "react";

const statusColors = {
  "in-progress": "bg-amber-100 text-amber-800",
  done: "bg-emerald-100 text-emerald-800",
  todo: "bg-slate-100 text-slate-800",
};

const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (!tasks.length) {
    return (
      <div className="card p-6 text-center text-slate-500">
        No tasks yet. Start by creating one.
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {tasks.map((task) => (
        <div
          key={task._id}
          className="card p-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h4 className="text-lg font-semibold text-slate-800">
                {task.title}
              </h4>
              <span
                className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[task.status]}`}
              >
                {task.status}
              </span>
            </div>
            {task.description && (
              <p className="text-sm text-slate-600">{task.description}</p>
            )}
            {task.dueDate && (
              <p className="text-xs text-slate-500">
                Due {new Date(task.dueDate).toLocaleDateString()}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm hover:bg-slate-100"
              onClick={() => onEdit(task)}
            >
              Edit
            </button>
            <button
              className="px-3 py-2 rounded-lg border border-rose-200 bg-rose-50 text-sm text-rose-700 hover:bg-rose-100"
              onClick={() => onDelete(task._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
