import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";

const DashboardPage = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [filters, setFilters] = useState({ search: "", status: "" });
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.status) params.status = filters.status;
      const res = await api.get("/tasks", { params });
      setTasks(res.data.tasks);
    } catch (err) {
      setError(err.message || "Unable to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreateOrUpdate = async (payload, resetForm) => {
    setFormLoading(true);
    setError("");
    try {
      if (selectedTask) {
        const res = await api.put(`/tasks/${selectedTask._id}`, payload);
        setTasks((prev) =>
          prev.map((t) => (t._id === selectedTask._id ? res.data.task : t))
        );
      } else {
        const res = await api.post("/tasks", payload);
        setTasks((prev) => [res.data.task, ...prev]);
      }
      setSelectedTask(null);
      resetForm();
    } catch (err) {
      setError(err.message || "Unable to save task");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.message || "Unable to delete task");
    }
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        filters.search === "" ||
        task.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        (task.description || "")
          .toLowerCase()
          .includes(filters.search.toLowerCase());
      const matchesStatus =
        filters.status === "" || task.status === filters.status;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, filters]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <section className="grid gap-3 md:grid-cols-2">
          <div className="card p-5 space-y-3">
            <p className="text-sm font-semibold text-indigo-600">Profile</p>
            <h2 className="text-xl font-bold text-slate-900">
              {user?.name || "Your name"}
            </h2>
            <p className="text-sm text-slate-600">{user?.email}</p>
            <p className="text-xs text-slate-500">
              Authenticated using JWT. Update endpoint ready at
              <code className="mx-1 text-indigo-600">PUT /api/auth/me</code>.
            </p>
          </div>
          <div className="card p-5 space-y-3">
            <p className="text-sm font-semibold text-indigo-600">
              Dashboard insights
            </p>
            <div className="flex gap-3">
              <div className="flex-1 bg-indigo-50 border border-indigo-100 rounded-xl p-3">
                <p className="text-xs text-indigo-700">Open</p>
                <p className="text-2xl font-bold text-indigo-800">
                  {tasks.filter((t) => t.status !== "done").length}
                </p>
              </div>
              <div className="flex-1 bg-emerald-50 border border-emerald-100 rounded-xl p-3">
                <p className="text-xs text-emerald-700">Done</p>
                <p className="text-2xl font-bold text-emerald-800">
                  {tasks.filter((t) => t.status === "done").length}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              Data pulled from MongoDB via Express and secured with JWT middleware.
            </p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <TaskForm
              onSubmit={handleCreateOrUpdate}
              loading={formLoading}
              selectedTask={selectedTask}
            />
          </div>
          <div className="lg:col-span-2 space-y-3">
            <div className="card p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex-1">
                  <input
                    className="input"
                    placeholder="Search by title or description"
                    value={filters.search}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, search: e.target.value }))
                    }
                  />
                </div>
                <select
                  className="input sm:w-48"
                  value={filters.status}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, status: e.target.value }))
                  }
                >
                  <option value="">All statuses</option>
                  <option value="todo">Todo</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
                <button
                  className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100"
                  onClick={fetchTasks}
                >
                  Refresh
                </button>
              </div>
              {error && (
                <div className="text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg p-2">
                  {error}
                </div>
              )}
              {loading ? (
                <p className="text-sm text-slate-600">Loading tasks...</p>
              ) : (
                <TaskList
                  tasks={filteredTasks}
                  onEdit={setSelectedTask}
                  onDelete={handleDelete}
                />
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
