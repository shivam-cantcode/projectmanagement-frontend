import React, { useEffect, useState } from "react";
import client from "../api/client";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { TextRotate } from "../components/TextRotate";
import { HeroPill, StarIcon } from "../components/HeroPill";

type Project = {
  project: {
    _id: string;
    name: string;
    description?: string;
    members?: number;
    createdBy?: string;
  };
  role: string;
};

export default function Projects() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [projectToDelete, setProjectToDelete] = useState<any>(null);

  const fetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await client.get("/projects");
      setProjects(data?.data ?? []);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Project name is required");
      return;
    }
    try {
      setError(null);
      await client.post("/projects", { name, description: desc });
      setName("");
      setDesc("");
      fetch();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to create project");
    }
  };

  const confirmDelete = async () => {
    if (!projectToDelete) return;
    try {
      setDeleting(projectToDelete._id);
      setError(null);
      await client.delete(`/projects/${projectToDelete._id}`);
      setProjectToDelete(null);
      fetch();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to delete project");
      setProjectToDelete(null);
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show welcome page for unauthenticated users
  if (!user) {
    return (
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="mb-16 text-center py-12 flex flex-col items-center">
          <HeroPill
            icon={<StarIcon />}
            text="New Feature: Advanced Task Tracking"
          />
          <h1 className="text-5xl font-bold mb-4 text-gray-900 flex flex-col items-center gap-4 mt-2">
            <span>Welcome to Project Manager</span>
            <span className="text-blue-600 min-h-[1.5em] flex items-center justify-center overflow-hidden">
              <TextRotate
                texts={[
                  "Organize your work",
                  "Collaborate with your team",
                  "Achieve your goals",
                  "Build amazing things",
                ]}
                mainClassName="overflow-hidden"
                staggerFrom="last"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-120%", opacity: 0 }}
                staggerDuration={0.025}
                splitBy="characters"
                rotationInterval={3000}
              />
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl">
            Everything you need to organize, collaborate, and manage your
            projects efficiently in one place.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/login"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition text-lg"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition text-lg"
            >
              Register
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-3 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-blue-600">
            <h3 className="text-2xl font-semibold mb-3 text-gray-900">
              📊 Project Management
            </h3>
            <p className="text-gray-600 mb-4">
              Create and organize projects. Track progress with tasks and
              subtasks.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>✓ Create multiple projects</li>
              <li>✓ Organize with descriptions</li>
              <li>✓ Track project status</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-green-600">
            <h3 className="text-2xl font-semibold mb-3 text-gray-900">
              👥 Team Collaboration
            </h3>
            <p className="text-gray-600 mb-4">
              Invite team members and manage roles. Collaborate seamlessly.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>✓ Add team members</li>
              <li>✓ Assign roles (MEMBER, ADMIN)</li>
              <li>✓ Manage permissions</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-purple-600">
            <h3 className="text-2xl font-semibold mb-3 text-gray-900">
              ✅ Task Tracking
            </h3>
            <p className="text-gray-600 mb-4">
              Create tasks, set status, and track completion with subtasks.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>✓ Task creation & assignment</li>
              <li>✓ Status tracking (TODO, IN PROGRESS, DONE)</li>
              <li>✓ Subtask management</li>
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-12 text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-lg mb-6 opacity-90">
            Create an account today and start managing your projects
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition text-lg"
          >
            Sign Up Now
          </Link>
        </div>
      </div>
    );
  }

  // Show projects dashboard for authenticated users
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-10 p-8 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-start">
        <HeroPill
          icon={<StarIcon />}
          text="Welcome back to your workspace"
          animate={false}
        />
        <h1 className="text-4xl font-bold mb-3 text-gray-900 mt-2">
          Projects Dashboard
        </h1>
        <div className="text-xl text-gray-600 flex items-center overflow-hidden h-8">
          <TextRotate
            texts={[
              "Manage your projects and collaborate with your team",
              "Track your tasks and hit your milestones",
              "Organize everything in one place",
            ]}
            mainClassName="text-blue-600 font-medium"
            staggerFrom="first"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-120%", opacity: 0 }}
            staggerDuration={0.02}
            splitBy="words"
            rotationInterval={3500}
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-lg font-semibold mb-4">Create New Project</h2>
        <form
          onSubmit={create}
          className="grid gap-4 grid-cols-1 md:grid-cols-4"
        >
          <input
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Project name"
            required
          />
          <input
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Description (optional)"
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition col-span-1 md:col-span-2"
            type="submit"
          >
            Create Project
          </button>
        </form>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">
            No projects yet. Create one to get started!
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div
              key={p.project._id}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
            >
              <Link to={`/projects/${p.project._id}`} className="block mb-4">
                <h3 className="text-xl font-semibold text-blue-600 hover:text-blue-700">
                  {p.project.name}
                </h3>
              </Link>
              <p className="text-gray-600 text-sm mb-3">
                {p.project.description || "No description"}
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500 mb-4 border-t pt-3">
                <div className="flex flex-col gap-1">
                  <span>
                    👥 Members:{" "}
                    <strong className="text-gray-700">
                      {p.project.members ?? 0}
                    </strong>
                  </span>
                  <span>
                    📅 Created:{" "}
                    {new Date(p.project.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
                  {p.role}
                </span>
              </div>
              <div className="flex gap-2">
                <Link
                  to={`/projects/${p.project._id}`}
                  className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition text-sm font-medium"
                >
                  View
                </Link>
                {p.role === "ADMIN" && (
                  <button
                    onClick={() => setProjectToDelete(p.project)}
                    disabled={deleting === p.project._id}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded transition text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {deleting === p.project._id ? "Deleting..." : "Delete"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Custom Delete Confirmation Modal ── */}
      {projectToDelete && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 transform transition-all scale-100 opacity-100">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100 mb-4 mx-auto">
              <svg
                className="w-6 h-6 text-red-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-center text-gray-900 mb-2">
              Delete Project?
            </h2>
            <p className="text-gray-500 text-center mb-6 text-sm">
              Are you sure you want to delete{" "}
              <strong className="text-gray-900">{projectToDelete.name}</strong>?
              This action cannot be undone and will permanently remove all tasks
              and members associated with it.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setProjectToDelete(null)}
                className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium rounded-xl transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition shadow-sm shadow-red-500/30"
              >
                Yes, delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
