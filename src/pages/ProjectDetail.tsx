import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import client from "../api/client";
import { useAuth } from "../context/AuthContext";
import { HeroPill } from "../components/HeroPill";

type Task = {
  _id: string;
  title: string;
  description?: string;
  status: string;
  assignedTo?: any;
  subtasks?: any[];
};

type Member = {
  _id: string;
  user: {
    _id: string;
    username: string;
    email: string;
  };
  role: string;
};

type NotificationType = "success" | "error" | "info";

interface Notification {
  message: string;
  type: NotificationType;
  icon: string;
}

export default function ProjectDetail() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [project, setProject] = useState<any>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [tab, setTab] = useState<"tasks" | "members">("tasks");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("TODO");
  const [assignedToEmail, setAssignedToEmail] = useState("");
  const [memberEmail, setMemberEmail] = useState("");
  const [memberRole, setMemberRole] = useState("MEMBER");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [subtaskTitle, setSubtaskTitle] = useState("");
  const [addingSubtask, setAddingSubtask] = useState(false);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [confirmDeleteSubtaskId, setConfirmDeleteSubtaskId] = useState<
    string | null
  >(null);
  const [confirmDeleteTaskId, setConfirmDeleteTaskId] = useState<string | null>(
    null,
  );
  const [confirmDeleteTaskTitle, setConfirmDeleteTaskTitle] =
    useState<string>("");

  const showNotification = (
    message: string,
    type: NotificationType = "success",
    icon = "✅",
  ) => {
    setNotification({ message, type, icon });
    setTimeout(() => setNotification(null), 3500);
  };

  const fetchAll = async () => {
    if (!projectId) return;
    try {
      setLoading(true);
      setError(null);
      const [projectRes, tasksRes, membersRes] = await Promise.all([
        client.get(`/projects/${projectId}`),
        client.get(`/tasks/project/${projectId}`),
        client.get(`/projects/${projectId}/members`),
      ]);
      setProject(projectRes?.data?.data);
      setTasks(tasksRes?.data?.data?.tasks ?? []);
      setMembers(membersRes?.data?.data ?? []);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to load project");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, [projectId]);

  const createTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectId || !title.trim() || !assignedToEmail.trim()) {
      setError("Project, title, and assignee are required");
      return;
    }
    try {
      setError(null);
      await client.post(`/tasks/project/${projectId}`, {
        title,
        description,
        status,
        assignedTo: assignedToEmail,
      });
      setTitle("");
      setDescription("");
      setStatus("TODO");
      setAssignedToEmail("");
      fetchAll();
      showNotification(
        `Task "${title}" created successfully!`,
        "success",
        "✅",
      );
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to create task");
    }
  };

  const deleteTask = async (taskId: string, taskTitle: string) => {
    setConfirmDeleteTaskId(taskId);
    setConfirmDeleteTaskTitle(taskTitle);
    showNotification("Are you sure?", "info", "⚠️");
  };

  const confirmDeleteTaskFunc = async () => {
    if (!confirmDeleteTaskId) return;
    try {
      setError(null);
      await client.delete(`/tasks/${confirmDeleteTaskId}`);
      fetchAll();
      setConfirmDeleteTaskId(null);
      setConfirmDeleteTaskTitle("");
      showNotification(
        `Task "${confirmDeleteTaskTitle}" deleted.`,
        "info",
        "🗑️",
      );
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to delete task");
      setConfirmDeleteTaskId(null);
      setConfirmDeleteTaskTitle("");
    }
  };

  const createSubtask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTask || !subtaskTitle.trim()) return;
    try {
      setAddingSubtask(true);
      await client.post(`/tasks/${selectedTask._id}/subtasks`, {
        title: subtaskTitle,
      });
      setSubtaskTitle("");
      // Re-fetch the selected task details
      const res = await client.get(`/tasks/${selectedTask._id}`);
      setSelectedTask(res?.data?.data ?? selectedTask);
      fetchAll();
      showNotification(`Subtask "${subtaskTitle}" added!`, "success", "📋");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to add subtask");
    } finally {
      setAddingSubtask(false);
    }
  };

  const toggleSubtaskCompletion = async (
    subtaskId: string,
    currentStatus: boolean,
  ) => {
    if (!selectedTask) return;
    try {
      await client.put(`/tasks/subtasks/${subtaskId}`, {
        isCompleted: !currentStatus,
      });
      // Re-fetch the selected task details
      const res = await client.get(`/tasks/${selectedTask._id}`);
      setSelectedTask(res?.data?.data ?? selectedTask);
      fetchAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to update subtask");
    }
  };

  const deleteSubtask = async (subtaskId: string) => {
    setConfirmDeleteSubtaskId(subtaskId);
    showNotification("Are you sure?", "info", "⚠️");
  };

  const confirmDeleteSubtask = async () => {
    if (!selectedTask || !confirmDeleteSubtaskId) return;
    try {
      await client.delete(`/tasks/subtasks/${confirmDeleteSubtaskId}`);
      // Re-fetch the selected task details
      const res = await client.get(`/tasks/${selectedTask._id}`);
      setSelectedTask(res?.data?.data ?? selectedTask);
      fetchAll();
      setConfirmDeleteSubtaskId(null);
      showNotification("Subtask deleted successfully", "info", "🗑️");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to delete subtask");
      setConfirmDeleteSubtaskId(null);
    }
  };

  const addMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectId || !memberEmail.trim()) {
      setError("Email is required");
      return;
    }
    try {
      setError(null);
      await client.post(`/projects/${projectId}/members`, {
        email: memberEmail,
        role: memberRole,
      });
      const addedEmail = memberEmail;
      setMemberEmail("");
      fetchAll();
      showNotification(
        `${addedEmail} added as ${memberRole}!`,
        "success",
        "👥",
      );
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to add member");
    }
  };

  const deleteMember = async (userId: string, username: string) => {
    if (!projectId || !confirm(`Remove ${username} from this project?`)) return;
    try {
      setError(null);
      await client.delete(`/projects/${projectId}/members/${userId}`);
      fetchAll();
      showNotification(
        `${username} has been removed from the project.`,
        "info",
        "👤",
      );
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to remove member");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading project...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white p-12 rounded-lg shadow-md text-center mt-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            Sign In to View Project Details
          </h2>
          <p className="text-gray-600 mb-8">
            Create an account or sign in to view full project details, tasks,
            and team members.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/login"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition"
            >
              Create Account
            </Link>
          </div>
          <p className="mt-8">
            <Link
              to="/projects"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Back to Projects
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* ── Toast Notification ── */}
      <div
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ${
          notification || confirmDeleteSubtaskId || confirmDeleteTaskId
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        {confirmDeleteTaskId ? (
          <div className="bg-white border-l-4 border-yellow-400 p-4 rounded-lg shadow-xl flex items-center gap-3 min-w-[400px]">
            <span className="text-2xl">⚠️</span>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">
                Delete task "{confirmDeleteTaskTitle}"?
              </p>
              <p className="text-sm text-gray-600">
                This will also delete all subtasks. This action cannot be
                undone.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setConfirmDeleteTaskId(null);
                  setConfirmDeleteTaskTitle("");
                }}
                className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteTaskFunc}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition"
              >
                Delete
              </button>
            </div>
          </div>
        ) : confirmDeleteSubtaskId ? (
          <div className="bg-white border-l-4 border-yellow-400 p-4 rounded-lg shadow-xl flex items-center gap-3 min-w-[400px]">
            <span className="text-2xl">⚠️</span>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">Delete subtask?</p>
              <p className="text-sm text-gray-600">
                This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmDeleteSubtaskId(null)}
                className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded-lg transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteSubtask}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition"
              >
                Delete
              </button>
            </div>
          </div>
        ) : notification ? (
          <HeroPill
            icon={<span className="text-sm">{notification.icon}</span>}
            text={notification.message}
            animate={false}
            className={`!mb-0 shadow-xl ${
              notification.type === "success"
                ? "ring-2 ring-green-400/40"
                : notification.type === "error"
                  ? "ring-2 ring-red-400/40"
                  : "ring-2 ring-blue-400/40"
            }`}
          />
        ) : null}
      </div>

      {/* ── Page Header ── */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">{project?.name ?? "Project"}</h1>
          <p className="text-gray-600 mt-1">{project?.description}</p>
        </div>
        <button
          onClick={() => navigate("/projects")}
          className="px-4 py-2 text-gray-600 hover:text-gray-800"
        >
          ← Back
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {/* ── Tabs ── */}
      <div className="flex gap-4 mb-6 border-b">
        <button
          onClick={() => setTab("tasks")}
          className={`py-2 px-4 font-medium ${
            tab === "tasks"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600"
          }`}
        >
          Tasks ({tasks.length})
        </button>
        <button
          onClick={() => setTab("members")}
          className={`py-2 px-4 font-medium ${
            tab === "members"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600"
          }`}
        >
          Members ({members.length})
        </button>
      </div>

      {/* ── Tasks Tab ── */}
      {tab === "tasks" && (
        <div>
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-lg font-semibold mb-4">Create Task</h2>
            <form onSubmit={createTask} className="space-y-4">
              <input
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Task title"
                required
              />
              <textarea
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description (optional)"
                rows={3}
              />
              <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
                <select
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="TODO">TODO</option>
                  <option value="IN_PROGRESS">IN PROGRESS</option>
                  <option value="DONE">DONE</option>
                </select>
                <input
                  type="email"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={assignedToEmail}
                  onChange={(e) => setAssignedToEmail(e.target.value)}
                  placeholder="Assignee email"
                  required
                />
                <button
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition"
                  type="submit"
                >
                  + Create Task
                </button>
              </div>
            </form>
          </div>

          {tasks.length === 0 ? (
            <div className="text-center py-8 text-gray-600">
              No tasks yet. Create one to get started!
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task._id}
                  className="bg-white p-4 rounded-lg shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="flex-1 cursor-pointer"
                      onClick={() => {
                        setSelectedTask(task);
                        setSubtaskTitle("");
                      }}
                    >
                      <h3 className="font-semibold text-lg">{task.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">
                        {task.description}
                      </p>
                      <div className="flex gap-3 mt-3 text-xs">
                        <span
                          className={`px-2 py-1 rounded ${
                            task.status === "DONE"
                              ? "bg-green-100 text-green-800"
                              : task.status === "IN_PROGRESS"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {task.status}
                        </span>
                        {task.assignedTo && (
                          <span className="text-gray-500">
                            Assigned to: {task.assignedTo.username}
                          </span>
                        )}
                        {task.subtasks && task.subtasks.length > 0 && (
                          <span className="text-blue-500">
                            📋 {task.subtasks.length} subtask
                            {task.subtasks.length > 1 ? "s" : ""}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => deleteTask(task._id, task.title)}
                      className="text-red-600 hover:text-red-800 ml-2 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Members Tab ── */}
      {tab === "members" && (
        <div>
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-lg font-semibold mb-4">Add Member</h2>
            <form
              onSubmit={addMember}
              className="grid gap-4 grid-cols-1 md:grid-cols-3"
            >
              <input
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={memberEmail}
                onChange={(e) => setMemberEmail(e.target.value)}
                placeholder="Email"
                type="email"
                required
              />
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={memberRole}
                onChange={(e) => setMemberRole(e.target.value)}
              >
                <option value="MEMBER">MEMBER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
              <button
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg transition"
                type="submit"
              >
                + Add Member
              </button>
            </form>
          </div>

          {members.length === 0 ? (
            <div className="text-center py-8 text-gray-600">
              No members yet.
            </div>
          ) : (
            <div className="space-y-3">
              {members.map((member) => (
                <div
                  key={member._id}
                  className="bg-white p-4 rounded-lg shadow-md flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-semibold">{member.user.username}</h3>
                    <p className="text-sm text-gray-600">{member.user.email}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      {member.role}
                    </span>
                    <button
                      onClick={() =>
                        deleteMember(member.user._id, member.user.username)
                      }
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Task Detail Modal (with Subtask form) ── */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold">{selectedTask.title}</h2>
              <button
                onClick={() => setSelectedTask(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none ml-4"
              >
                ×
              </button>
            </div>

            {selectedTask.description && (
              <p className="text-gray-600 mb-4">{selectedTask.description}</p>
            )}

            <div className="mb-5">
              <span
                className={`inline-block px-3 py-1 rounded text-sm ${
                  selectedTask.status === "DONE"
                    ? "bg-green-100 text-green-800"
                    : selectedTask.status === "IN_PROGRESS"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-800"
                }`}
              >
                {selectedTask.status}
              </span>
              {selectedTask.assignedTo && (
                <span className="ml-3 text-sm text-gray-500">
                  Assigned to:{" "}
                  <strong>{selectedTask.assignedTo.username}</strong>
                </span>
              )}
            </div>

            {/* Subtasks list */}
            <div className="mb-5">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                📋 Subtasks
                {selectedTask.subtasks && selectedTask.subtasks.length > 0 && (
                  <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">
                    {selectedTask.subtasks.length}
                  </span>
                )}
              </h3>
              {selectedTask.subtasks && selectedTask.subtasks.length > 0 ? (
                <ul className="space-y-2 mb-4">
                  {selectedTask.subtasks.map((st: any) => (
                    <li
                      key={st._id}
                      className="flex items-center justify-between gap-2 text-sm p-2 bg-gray-50 rounded border border-gray-100 hover:border-gray-200 transition"
                    >
                      <div className="flex items-center gap-2 flex-1">
                        <button
                          onClick={() =>
                            toggleSubtaskCompletion(st._id, st.isCompleted)
                          }
                          className={`w-4 h-4 rounded-full border-2 flex-shrink-0 transition cursor-pointer ${
                            st.isCompleted
                              ? "bg-green-500 border-green-500"
                              : "border-gray-300 hover:border-green-500"
                          }`}
                          title={
                            st.isCompleted ? "Mark incomplete" : "Mark complete"
                          }
                          type="button"
                        />
                        <span
                          className={
                            st.isCompleted ? "line-through text-gray-400" : ""
                          }
                        >
                          {st.title}
                        </span>
                      </div>
                      <button
                        onClick={() => deleteSubtask(st._id)}
                        className="text-red-500 hover:text-red-700 transition text-xs flex-shrink-0 hover:bg-red-50 px-1 py-0.5 rounded"
                        title="Delete subtask"
                        type="button"
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-400 mb-4">No subtasks yet.</p>
              )}

              {/* Add Subtask form */}
              <form onSubmit={createSubtask} className="flex gap-2">
                <input
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={subtaskTitle}
                  onChange={(e) => setSubtaskTitle(e.target.value)}
                  placeholder="Add a subtask..."
                  required
                />
                <button
                  type="submit"
                  disabled={addingSubtask}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition disabled:opacity-50"
                >
                  {addingSubtask ? "Adding..." : "+ Add"}
                </button>
              </form>
            </div>

            <button
              onClick={() => setSelectedTask(null)}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 rounded-lg transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
