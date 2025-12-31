import React, { useEffect, useState } from "react";

const initialState = {
  title: "",
  description: "",
  status: "todo",
  dueDate: "",
};

const TaskForm = ({ onSubmit, loading, selectedTask }) => {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (selectedTask) {
      setForm({
        title: selectedTask.title || "",
        description: selectedTask.description || "",
        status: selectedTask.status || "todo",
        dueDate: selectedTask.dueDate
          ? selectedTask.dueDate.substring(0, 10)
          : "",
      });
    } else {
      setForm(initialState);
    }
  }, [selectedTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit(form, () => setForm(initialState));
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-800">
          {selectedTask ? "Update Task" : "Create Task"}
        </h3>
        {selectedTask && (
          <button
            type="button"
            className="text-sm text-indigo-600 hover:text-indigo-800"
            onClick={() => setForm(initialState)}
          >
            Clear
          </button>
        )}
      </div>
      <div>
        <label className="text-sm text-slate-600">Title</label>
        <input
          className="input"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Design onboarding flow"
          required
        />
      </div>
      <div>
        <label className="text-sm text-slate-600">Description</label>
        <textarea
          className="input"
          rows={3}
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Add more context"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="text-sm text-slate-600">Status</label>
          <select
            name="status"
            className="input"
            value={form.status}
            onChange={handleChange}
          >
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm text-slate-600">Due date</label>
          <input
            type="date"
            name="dueDate"
            className="input"
            value={form.dueDate}
            onChange={handleChange}
          />
        </div>
      </div>
      <button className="btn-primary w-full" disabled={loading}>
        {selectedTask ? "Save changes" : "Create task"}
      </button>
    </form>
  );
};

export default TaskForm;
