// src/pages/Signup.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Toast from "../components/shared/Toast";
import Modal from "../components/shared/Modal";

const PASSWORD_MIN = 8;

function passwordStrength(password) {
  let score = 0;
  if (password.length >= PASSWORD_MIN) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score; // 0..4
}

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    agree: false
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  useEffect(() => {
    document.getElementById("name")?.focus();
  }, []);

  function handleChange(field) {
    return (e) => {
      const value = field === "agree" ? e.target.checked : e.target.value;
      setForm((p) => ({ ...p, [field]: value }));
      setErrors((p) => ({ ...p, [field]: undefined, form: undefined }));
    };
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your full name.";
    if (!form.email.trim()) e.email = "Please enter your email.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Please enter a valid email.";
    if (!form.phone.trim()) e.phone = "Please enter phone number.";
    else if (!/^[0-9+\-\s]{7,15}$/.test(form.phone)) e.phone = "Please enter a valid phone number.";
    if (!form.password) e.password = "Please choose a password.";
    else if (form.password.length < PASSWORD_MIN)
      e.password = `Password must be at least ${PASSWORD_MIN} characters.`;
    if (!form.confirm) e.confirm = "Please confirm your password.";
    else if (form.password !== form.confirm) e.confirm = "Passwords do not match.";
    if (!form.agree) e.agree = "You must agree to the terms.";

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 900));
      // mock save
      const mockUser = { name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() };
      const existing = JSON.parse(localStorage.getItem("mock_users") || "[]");
      existing.push({ ...mockUser, password: form.password });
      localStorage.setItem("mock_users", JSON.stringify(existing));

      setToastOpen(true);
      setTimeout(() => {
        setToastOpen(false);
        navigate("/login");
      }, 1100);
    } catch (err) {
      setErrors({ form: "Unable to create account. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  const strength = passwordStrength(form.password);
  const strengthPct = (strength / 4) * 100;
  const strengthLabel =
    strength <= 1 ? "Weak" : strength === 2 ? "Fair" : strength === 3 ? "Good" : "Strong";
  const strengthColor =
    strength <= 1 ? "bg-red-400" : strength === 2 ? "bg-yellow-400" : strength === 3 ? "bg-teal-400" : "bg-teal-600";

  return (
    <div className="min-h-[70vh] flex items-start md:items-center py-12 md:py-20 bg-softgray">
      <div className="w-full max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-md p-8 md:p-10">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-serif text-navy">Create an account</h1>
            <p className="text-sm text-gray-600 mt-2">
              Sign up to save properties, contact agents and manage your listings.
            </p>
          </div>

          {errors.form && (
            <div role="alert" className="mb-4 text-sm text-red-700 bg-red-50 p-3 rounded">
              {errors.form}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {/* two-column grid on md */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-sm font-medium text-gray-700">Full name</span>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-teal/40 focus:outline-none ${
                    errors.name ? "border-red-300" : "border-gray-200"
                  }`}
                  aria-invalid={errors.name ? "true" : "false"}
                />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
              </label>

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
                  autoComplete="email"
                />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
              </label>

              <label className="block">
                <span className="text-sm font-medium text-gray-700">Phone</span>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-teal/40 focus:outline-none ${
                    errors.phone ? "border-red-300" : "border-gray-200"
                  }`}
                  aria-invalid={errors.phone ? "true" : "false"}
                  autoComplete="tel"
                />
                {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
              </label>

              {/* Password block with strength - keep on the right column */}
              <div className="space-y-2">
                <label className="block">
                  <span className="text-sm font-medium text-gray-700">Password</span>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={handleChange("password")}
                      className={`mt-1 block w-full rounded-lg border px-3 py-2 pr-12 focus:ring-2 focus:ring-teal/40 focus:outline-none ${
                        errors.password ? "border-red-300" : "border-gray-200"
                      }`}
                      aria-invalid={errors.password ? "true" : "false"}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-600"
                      aria-pressed={showPassword}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </label>

                <div className="text-xs text-gray-500">
                  Min {PASSWORD_MIN} chars. Use uppercase, numbers, and a symbol for a stronger password.
                </div>

                {/* strength */}
                <div className="h-2 bg-gray-200 rounded overflow-hidden mt-1">
                  <div
                    className={`${strengthColor}`}
                    style={{ width: `${strengthPct}%`, height: "100%" }}
                  />
                </div>
                <div className="text-xs text-gray-500">Strength: <span className="font-medium">{strengthLabel}</span></div>

                {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
              </div>

              {/* Confirm password */}
              <div className="space-y-2">
                <label className="block">
                  <span className="text-sm font-medium text-gray-700">Confirm password</span>
                  <div className="relative">
                    <input
                      id="confirm"
                      name="confirm"
                      type={showConfirm ? "text" : "password"}
                      value={form.confirm}
                      onChange={handleChange("confirm")}
                      className={`mt-1 block w-full rounded-lg border px-3 py-2 pr-12 focus:ring-2 focus:ring-teal/40 focus:outline-none ${
                        errors.confirm ? "border-red-300" : "border-gray-200"
                      }`}
                      aria-invalid={errors.confirm ? "true" : "false"}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-600"
                      aria-pressed={showConfirm}
                    >
                      {showConfirm ? "Hide" : "Show"}
                    </button>
                  </div>
                </label>
                {errors.confirm && <p className="mt-1 text-sm text-red-600">{errors.confirm}</p>}
              </div>
            </div>

            {/* Terms */}
            <div className="mt-4 flex items-start gap-3">
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={handleChange("agree")}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <span className="text-sm text-gray-700">
                  I agree to the{" "}
                  <button type="button" onClick={() => setTermsOpen(true)} className="text-teal hover:underline">
                    Terms & Conditions
                  </button>
                </span>
              </label>
              {errors.agree && <p className="text-sm text-red-600 mt-1">{errors.agree}</p>}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center px-6 py-3 bg-teal text-white rounded-lg shadow hover:bg-teal/90 disabled:opacity-60"
              >
                {submitting ? "Creating account..." : "Create account"}
              </button>

              <button
                type="button"
                onClick={() =>
                  setForm({ name: "", email: "", phone: "", password: "", confirm: "", agree: false }) || setErrors({})
                }
                className="px-4 py-2 border rounded-lg"
              >
                Reset
              </button>

              <div className="ml-auto text-sm text-gray-600">
                Already have an account?{" "}
                <a href="/login" className="text-teal hover:underline">Sign in</a>
              </div>
            </div>
          </form>
        </div>
      </div>

      <Toast show={toastOpen} onClose={() => setToastOpen(false)}>Account created — redirecting to login...</Toast>

      <Modal open={termsOpen} onClose={() => setTermsOpen(false)} title="Terms & Conditions">
        <div className="prose max-w-none">
          <p><strong>Radhe Mohan Associates — Terms & Conditions (demo)</strong></p>
          <p>This is a demo signup flow. No real accounts are created on a backend in this project. Replace this modal content with your legal terms before launching.</p>
        </div>
        <div className="mt-4 text-right">
          <button onClick={() => setTermsOpen(false)} className="px-4 py-2 bg-teal text-white rounded-lg">Close</button>
        </div>
      </Modal>
    </div>
  );
}
