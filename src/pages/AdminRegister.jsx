import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ShieldCheck,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Code2,
  CheckCircle2,
} from "lucide-react";

import { AdminAuthContext } from "../context/AdminAuthContext";

function AdminRegister() {
  const navigate = useNavigate();

  const { registerAdmin } = useContext(AdminAuthContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword } = formData;

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = registerAdmin(name, email, password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setSuccess("Account created successfully!");

    setTimeout(() => {
      navigate("/admin/login");
    }, 1200);
  };

  const inputClass =
    "w-full rounded-xl border border-[#DCE5EA] bg-white py-3 pl-11 pr-4 text-sm text-[#0A0A0A] outline-none transition focus:border-[#007BA7] focus:ring-2 focus:ring-[#007BA7]/10 dark:border-[#292929] dark:bg-[#151515] dark:text-white";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F8FA] px-4 py-10 dark:bg-[#0A0A0A]">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[#DCE5EA] bg-white shadow-xl dark:border-[#292929] dark:bg-[#151515] md:grid-cols-2">

        {/* Left Side */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#0A0A0A] p-10 text-white md:flex">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#007BA7]/30 blur-3xl" />

          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#FF2D95]/20 blur-3xl" />

          <div className="relative z-10">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#007BA7] p-3">
                <Code2 size={25} />
              </div>

              <span className="text-xl font-bold">
                DevExplorer
              </span>
            </div>

            <div className="mt-24">

              <p className="mb-4 text-sm font-semibold uppercase tracking-[3px] text-[#FF2D95]">
                Admin Registration
              </p>

              <h1 className="text-4xl font-bold leading-tight">
                Create your
                <span className="block text-[#007BA7]">
                  admin account.
                </span>
              </h1>

              <p className="mt-6 max-w-sm leading-7 text-gray-400">
                Join DevExplorer and manage your developer
                discovery experience from one place.
              </p>

            </div>

          </div>

          <div className="relative z-10 flex items-center gap-2 text-sm text-gray-400">
            <ShieldCheck size={18} className="text-[#FF2D95]" />
            Admin Access Portal
          </div>

        </div>

        {/* Registration Form */}
        <div className="flex items-center justify-center p-6 sm:p-10">

          <div className="w-full max-w-md">

            <div className="mb-8">

              <div className="mb-5 inline-flex rounded-xl bg-[#007BA7]/10 p-3 text-[#007BA7]">
                <ShieldCheck size={28} />
              </div>

              <h2 className="text-3xl font-bold text-[#0A0A0A] dark:text-white">
                Create Account
              </h2>

              <p className="mt-2 text-sm text-[#64748B] dark:text-[#A1A1AA]">
                Register as a DevExplorer administrator.
              </p>

            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Full Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#0A0A0A] dark:text-white">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#0A0A0A] dark:text-white">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="admin@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#0A0A0A] dark:text-white">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    className={`${inputClass} pr-12`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#007BA7]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#0A0A0A] dark:text-white">
                  Confirm Password
                </label>

                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                  />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className={`${inputClass} pr-12`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#007BA7]"
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
                  {error}
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-600 dark:border-green-900 dark:bg-green-950/30 dark:text-green-400">
                  <CheckCircle2 size={18} />
                  {success}
                </div>
              )}

              {/* Register Button */}
              <button
                type="submit"
                disabled={Boolean(success)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#007BA7] py-3.5 font-semibold text-white transition hover:bg-[#00668B] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Create Account
                <ArrowRight size={18} />
              </button>

            </form>

            <p className="mt-7 text-center text-sm text-[#64748B] dark:text-[#A1A1AA]">

              Already have an account?{" "}

              <Link
                to="/admin/login"
                className="font-semibold text-[#007BA7] hover:text-[#FF2D95]"
              >
                Sign In
              </Link>

            </p>

            <Link
              to="/"
              className="mt-5 block text-center text-sm font-medium text-[#64748B] transition hover:text-[#FF2D95]"
            >
              ← Back to DevExplorer
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminRegister;