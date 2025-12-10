// src/pages/Login.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Toast from "../components/shared/Toast";
import Modal from "../components/shared/Modal";

/**
 * Login Page (frontend-only mock)
 *
 * Mock credentials (from project):
 *   email: associatesradhemohan@gmail.com
 *   password: 9818900012@1
 *
 * - Shows validation errors
 * - "Remember me" persists email in localStorage
 * - Shows a mock "forgot password" modal (UI only)
 * - On success, shows toast then navigates to "/"
 */

const MOCK_EMAIL = "associatesradhemohan@gmail.com";
const MOCK_PASSWORD = "9818900012@1";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: localStorage.getItem("savedEmail") || "",
    password: "",
    remember: !!localStorage.getItem("savedEmail"),
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMsg, setForgotMsg] = useState("");

  useEffect(() => {
    // focus first field on mount
    const el = document.getElementById("email");
    el?.focus();
  }, []);

  function validate() {
    const e = {};
    if (!form.email.trim()) {
      e.email = "Please enter your email.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      e.email = "Please enter a valid email address.";
    }

    if (!form.password) {
      e.password = "Please enter your password.";
    } else if (form.password.length < 6) {
      e.password = "Password must be at least 6 characters.";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      // Simulate network delay
      await new Promise((r) => setTimeout(r, 900));

      // Mock auth check
      if (form.email === MOCK_EMAIL && form.password === MOCK_PASSWORD) {
        // handle "remember me"
        if (form.remember) {
          localStorage.setItem("savedEmail", form.email);
        } else {
          localStorage.removeItem("savedEmail");
        }

        setToastOpen(true);
        // after small delay, navigate to homepage
        setTimeout(() => {
          setToastOpen(false);
          navigate("/");
        }, 1100);
      } else {
        setErrors({ form: "Invalid credentials. Please check your email/password." });
      }
    } catch (err) {
      setErrors({ form: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  function handleChange(field) {
    return (e) => {
      const value = field === "remember" ? e.target.checked : e.target.value;
      setForm((p) => ({ ...p, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
    };
  }

  // Forgot password (UI only)
  async function handleForgotSubmit(e) {
    e.preventDefault();
    setForgotMsg("");
    if (!forgotEmail || !/^\S+@\S+\.\S+$/.test(forgotEmail)) {
      setForgotMsg("Please enter a valid email to receive password reset instructions.");
      return;
    }
    // simulate sending
    await new Promise((r) => setTimeout(r, 800));
    setForgotMsg(
      `If ${forgotEmail} exists in our system, you will receive password reset instructions (mock).`
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="bg-white rounded-xl2 shadow-soft p-8">
        <h1 className="text-2xl font-serif text-navy mb-2">Sign in to your account</h1>
        <p className="text-gray-600 mb-6">
          Use your company email to login. This is a frontend-only mock — no backend is called.
        </p>

        {errors.form && (
          <div role="alert" className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded">
            {errors.form}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-4">
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Email</span>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange("email")}
                className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-teal/40 focus:outline-none ${
                  errors.email ? "border-red-300" : "border-gray-200"
                }`}
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "error-email" : undefined}
                autoComplete="email"
              />
              {errors.email && (
                <p id="error-email" className="mt-1 text-sm text-red-600">
                  {errors.email}
                </p>
              )}
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">Password</span>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange("password")}
                className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-teal/40 focus:outline-none ${
                  errors.password ? "border-red-300" : "border-gray-200"
                }`}
                aria-invalid={errors.password ? "true" : "false"}
                aria-describedby={errors.password ? "error-password" : undefined}
                autoComplete="current-password"
              />
              {errors.password && (
                <p id="error-password" className="mt-1 text-sm text-red-600">
                  {errors.password}
                </p>
              )}
            </label>

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={handleChange("remember")}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="text-sm text-teal hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-6 py-3 bg-teal text-white rounded-lg shadow hover:bg-teal/90 disabled:opacity-60"
                disabled={submitting}
              >
                {submitting ? "Signing in..." : "Sign in"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setForm({ email: "", password: "", remember: false });
                  setErrors({});
                  localStorage.removeItem("savedEmail");
                }}
                className="px-4 py-2 border rounded-lg"
              >
                Reset
              </button>
            </div>
          </div>
        </form>

        <div className="mt-6 text-sm text-gray-600">
          Don’t have an account?{" "}
          <a href="/signup" className="text-teal hover:underline">
            Create one
          </a>
          . (Mock UI)
        </div>

        <div className="mt-6 text-xs text-gray-400">
          <strong>Demo credentials:</strong> associatesradhemohan@gmail.com / 9818900012@1
        </div>
      </div>

      {/* Toast for success */}
      <Toast show={toastOpen} onClose={() => setToastOpen(false)}>
        Login successful — redirecting...
      </Toast>

      {/* Forgot password modal (UI only) */}
      <Modal open={forgotOpen} onClose={() => setForgotOpen(false)} title="Forgot password">
        <form onSubmit={handleForgotSubmit}>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Email</span>
            <input
              type="email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              className="mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-teal/40 focus:outline-none border-gray-200"
              placeholder="you@example.com"
            />
          </label>

          {forgotMsg && <p className="mt-3 text-sm text-gray-600">{forgotMsg}</p>}

          <div className="mt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              className="px-4 py-2 border rounded-lg"
            >
              Cancel
            </button>

            <button type="submit" className="px-4 py-2 bg-teal text-white rounded-lg">
              Send instructions
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
