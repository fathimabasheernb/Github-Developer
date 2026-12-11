import { useState, useContext } from "react";
import {
  Link,
  useNavigate,
  Navigate,
} from "react-router-dom";

import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Code2,
  LogIn,
} from "lucide-react";

import { AdminAuthContext } from "../context/AdminAuthContext";

function AdminLogin() {
  const navigate = useNavigate();

  const { loginAdmin, isAuthenticated } =
    useContext(AdminAuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    const result = loginAdmin(
      formData.email,
      formData.password
    );

    if (!result.success) {
      setError(result.message);
      return;
    }

    // Redirect to the existing main Dashboard
    navigate("/", { replace: true });
  };

  const inputClass =
    "w-full rounded-xl border border-[#DCE5EA] bg-white py-3 pl-11 pr-12 text-sm text-[#0A0A0A] outline-none transition focus:border-[#007BA7] focus:ring-2 focus:ring-[#007BA7]/10 dark:border-[#292929] dark:bg-[#151515] dark:text-white";

  // Already logged in? Redirect to main Dashboard.
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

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
                Admin Portal
              </p>

              <h1 className="text-4xl font-bold leading-tight">
                Welcome
                <span className="block text-[#007BA7]">
                  Back, Admin.
                </span>
              </h1>

              <p className="mt-6 max-w-sm leading-7 text-gray-400">
                Sign in to access your DevExplorer dashboard
                and manage your application.
              </p>

            </div>

          </div>

          <div className="relative z-10 flex items-center gap-2 text-sm text-gray-400">
            <ShieldCheck size={18} className="text-[#FF2D95]" />
            Admin Access Portal
          </div>

        </div>

        {/* Login Form */}
        <div className="flex items-center justify-center p-6 sm:p-10">

          <div className="w-full max-w-md">

            <div className="mb-8">

              <div className="mb-5 inline-flex rounded-xl bg-[#007BA7]/10 p-3 text-[#007BA7]">
                <LogIn size={28} />
              </div>

              <h2 className="text-3xl font-bold text-[#0A0A0A] dark:text-white">
                Admin Login
              </h2>

              <p className="mt-2 text-sm text-[#64748B] dark:text-[#A1A1AA]">
                Enter your credentials to continue.
              </p>

            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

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
                    autoComplete="username"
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
                    placeholder="Enter your password"
                    className={inputClass}
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#007BA7]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400"
                >
                  {error}
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#007BA7] py-3.5 font-semibold text-white transition hover:bg-[#00668B]"
              >
                Sign In
                <ArrowRight size={18} />
              </button>

            </form>

            <p className="mt-7 text-center text-sm text-[#64748B] dark:text-[#A1A1AA]">
              Don't have an admin account?{" "}

              <Link
                to="/admin/register"
                className="font-semibold text-[#007BA7] hover:text-[#FF2D95]"
              >
                Register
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

export default AdminLogin;