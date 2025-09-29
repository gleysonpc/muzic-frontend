import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const auth = useAuth();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await auth.register(form);
    setLoading(false);
  };

  return (
    <main className="grow flex items-center justify-center bg-gray-50 dark:bg-gray-900 h-dvh">
      <div className="w-full max-w-md p-6 bg-white dark:bg-gray-800 rounded-md shadow-md mt-12">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">Create your account</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              required
              className="mt-1 block w-full rounded-md border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              required
              className="mt-1 block w-full rounded-md border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={onChange}
              required
              className="mt-1 block w-full rounded-md border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center justify-between">
            <button type="submit" className="btn bg-indigo-600 hover:bg-indigo-500 text-white w-100 cursor-pointer" disabled={loading}>
              {loading ? "Creating…" : "Create account"}
            </button>
          </div>
          <p className=" text-gray-800 dark:text-gray-100 text-center ">
            Do you have an account?
            <Link
              to="/signin"
              className="font-medium text-violet-500 hover:text-violet-600 dark:hover:text-violet-400 px-2"
            >
              Sign In page
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
};
