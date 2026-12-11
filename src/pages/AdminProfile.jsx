import { useContext, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  UserRound,
  Mail,
  Camera,
  Upload,
  Trash2,
  Save,
  X,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { AdminAuthContext } from "../context/AdminAuthContext";
import { AppSettingsContext } from "../context/AppSettingsContext";

function AdminProfile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const { admin, updateAdminProfile } =
    useContext(AdminAuthContext);

  const { theme } = useContext(AppSettingsContext);

  const isDark = theme === "dark";

  const [formData, setFormData] = useState({
    name: admin?.name || "",
    email: admin?.email || "",
    image: admin?.image || "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [isSaving, setIsSaving] = useState(false);

  const cardStyle = isDark
    ? "border-[#292929] bg-[#151515] text-white"
    : "border-[#DCE5EA] bg-white text-[#0A0A0A]";

  const inputClass = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[#007BA7] focus:ring-2 focus:ring-[#007BA7]/10 ${
    isDark
      ? "border-[#292929] bg-[#0A0A0A] text-white"
      : "border-[#DCE5EA] bg-[#F5F8FA] text-[#0A0A0A]"
  }`;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setMessage("");
  };

  // Upload profile image
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image file.");
      setMessageType("error");
      e.target.value = "";
      return;
    }

    if (file.size > 1024 * 1024) {
      setMessage("Image size must be less than 1 MB.");
      setMessageType("error");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        image: reader.result,
      }));

      setMessage("");
    };

    reader.onerror = () => {
      setMessage("Unable to read the selected image.");
      setMessageType("error");
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // Remove profile image
  const handleRemoveImage = () => {
    setFormData((prev) => ({
      ...prev,
      image: "",
    }));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setMessage("");
  };

  // Save profile
  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("");

    if (!formData.name.trim() || !formData.email.trim()) {
      setMessage("Please enter your name and email address.");
      setMessageType("error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email.trim())) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    setIsSaving(true);

    const result = updateAdminProfile(formData);

    setIsSaving(false);

    if (!result.success) {
      setMessage(result.message);
      setMessageType("error");
      return;
    }

    setMessage(result.message);
    setMessageType("success");
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const initial = formData.name?.charAt(0)?.toUpperCase() || "A";

  return (
    <div className="min-h-full p-5 md:p-8">

      {/* Page Heading */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

        <div>
          <button
            onClick={handleCancel}
            className="mb-3 flex items-center gap-2 text-sm font-medium text-[#007BA7] transition hover:text-[#FF2D95]"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <h1 className="text-2xl font-bold md:text-3xl">
            Admin Profile
          </h1>

          <p className={`mt-2 text-sm ${
            isDark ? "text-gray-400" : "text-gray-500"
          }`}>
            Manage your personal information and profile picture.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-[#007BA7]/10 px-4 py-3 text-sm font-semibold text-[#007BA7]">
          <ShieldCheck size={19} />
          Admin Account
        </div>

      </div>

      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">

        {/* Profile Picture Card */}
        <div className={`rounded-2xl border p-6 shadow-sm ${cardStyle}`}>

          <h2 className="text-lg font-bold">
            Profile Picture
          </h2>

          <p className={`mt-1 text-sm ${
            isDark ? "text-gray-400" : "text-gray-500"
          }`}>
            Update your account photo.
          </p>

          <div className="mt-8 flex flex-col items-center">

            {/* Avatar */}
            <div className="relative">

              {formData.image ? (
                <img
                  src={formData.image}
                  alt="Admin profile"
                  className="h-36 w-36 rounded-full border-4 border-[#007BA7] object-cover shadow-lg"
                />
              ) : (
                <div className="flex h-36 w-36 items-center justify-center rounded-full border-4 border-[#007BA7] bg-[#007BA7]/10 text-5xl font-bold text-[#007BA7]">
                  {initial}
                </div>
              )}

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-1 right-1 rounded-full bg-[#007BA7] p-3 text-white shadow-lg transition hover:bg-[#00658A]"
                title="Upload profile picture"
              >
                <Camera size={19} />
              </button>

            </div>

            <h3 className="mt-5 text-lg font-bold">
              {formData.name || "Admin Name"}
            </h3>

            <p className={`mt-1 text-sm ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}>
              {formData.email}
            </p>

            <div className="mt-6 flex w-full flex-col gap-3">

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#007BA7] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#00658A]"
              >
                <Upload size={17} />
                Upload Image
              </button>

              {formData.image && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-300 px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-500/10"
                >
                  <Trash2 size={17} />
                  Remove Image
                </button>
              )}

            </div>

            <p className={`mt-4 text-center text-xs ${
              isDark ? "text-gray-500" : "text-gray-400"
            }`}>
              JPG, PNG, WEBP · Maximum 1 MB
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleImageUpload}
              className="hidden"
            />

          </div>
        </div>

        {/* Profile Details */}
        <div className={`rounded-2xl border p-6 shadow-sm lg:col-span-2 ${cardStyle}`}>

          <div className="mb-7">
            <h2 className="text-lg font-bold">
              Personal Information
            </h2>

            <p className={`mt-1 text-sm ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}>
              Edit your admin account details below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Full Name
              </label>

              <div className="relative">
                <UserRound
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#007BA7]"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#007BA7]"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            {/* Account Type */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Account Type
              </label>

              <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
                isDark
                  ? "border-[#292929] bg-[#0A0A0A]"
                  : "border-[#DCE5EA] bg-[#F5F8FA]"
              }`}>
                <ShieldCheck
                  size={19}
                  className="text-[#007BA7]"
                />

                <span className="text-sm font-medium">
                  Administrator
                </span>

                <span className="ml-auto rounded-full bg-[#007BA7]/10 px-3 py-1 text-xs font-semibold text-[#007BA7]">
                  Active
                </span>
              </div>
            </div>

            {/* Feedback Message */}
            {message && (
              <div
                role="alert"
                className={`flex items-center gap-2 rounded-xl border p-3 text-sm ${
                  messageType === "success"
                    ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-400"
                    : "border-red-200 bg-red-50 text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400"
                }`}
              >
                {messageType === "success" ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <AlertCircle size={18} />
                )}

                {message}
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-wrap justify-end gap-3 border-t border-[#DCE5EA] pt-6 dark:border-[#292929]">

              <button
                type="button"
                onClick={handleCancel}
                className={`flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                  isDark
                    ? "border-[#292929] text-gray-300 hover:bg-[#292929]"
                    : "border-[#DCE5EA] text-gray-600 hover:bg-gray-100"
                }`}
              >
                <X size={17} />
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="flex items-center gap-2 rounded-xl bg-[#007BA7] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#00658A] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {isSaving ? "Saving..." : "Save Changes"}
              </button>

            </div>

          </form>
        </div>

      </div>
    </div>
  );
}

export default AdminProfile;