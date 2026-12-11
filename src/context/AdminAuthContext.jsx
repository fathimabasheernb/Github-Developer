import {
  createContext,
  useState,
  useEffect,
  useCallback,
} from "react";

export const AdminAuthContext = createContext();

const getStoredAdmins = () => {
  try {
    const admins = JSON.parse(
      localStorage.getItem("github_admins")
    );

    return Array.isArray(admins) ? admins : [];
  } catch {
    return [];
  }
};

const getStoredSession = () => {
  try {
    return JSON.parse(
      localStorage.getItem("github_admin_session")
    );
  } catch {
    return null;
  }
};

export const AdminAuthProvider = ({ children }) => {
  const [admins, setAdmins] = useState(getStoredAdmins);
  const [admin, setAdmin] = useState(getStoredSession);

  // Save registered admins
  useEffect(() => {
    try {
      localStorage.setItem(
        "github_admins",
        JSON.stringify(admins)
      );
    } catch (error) {
      console.error("Unable to save admins:", error);
    }
  }, [admins]);

  // Save login session
  useEffect(() => {
    try {
      if (admin) {
        localStorage.setItem(
          "github_admin_session",
          JSON.stringify(admin)
        );
      } else {
        localStorage.removeItem("github_admin_session");
      }
    } catch (error) {
      console.error("Unable to save admin session:", error);
    }
  }, [admin]);

  // Register admin
  const registerAdmin = useCallback((name, email, password) => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail || !password) {
      return {
        success: false,
        message: "Please fill in all fields.",
      };
    }

    const existingAdmin = admins.some(
      (item) => item.email === cleanEmail
    );

    if (existingAdmin) {
      return {
        success: false,
        message: "An account with this email already exists.",
      };
    }

    const newAdmin = {
      id: Date.now(),
      name: cleanName,
      email: cleanEmail,
      password,
      image: "",
    };

    setAdmins((prev) => [...prev, newAdmin]);

    return {
      success: true,
      message: "Registration successful!",
    };
  }, [admins]);

  // Login admin
  const loginAdmin = useCallback((email, password) => {
    const cleanEmail = email.trim().toLowerCase();

    const existingAdmin = admins.find(
      (item) =>
        item.email === cleanEmail &&
        item.password === password
    );

    if (!existingAdmin) {
      return {
        success: false,
        message: "Invalid email or password.",
      };
    }

    const session = {
      id: existingAdmin.id,
      name: existingAdmin.name,
      email: existingAdmin.email,
      image: existingAdmin.image || "",
    };

    setAdmin(session);

    return {
      success: true,
      message: "Welcome back!",
    };
  }, [admins]);

  // Update admin profile
  const updateAdminProfile = useCallback(
    (updatedDetails) => {
      if (!admin) {
        return {
          success: false,
          message: "Please log in first.",
        };
      }

      const cleanName = updatedDetails.name?.trim();
      const cleanEmail = updatedDetails.email?.trim().toLowerCase();

      if (!cleanName || !cleanEmail) {
        return {
          success: false,
          message: "Name and email are required.",
        };
      }

      const emailExists = admins.some(
        (item) =>
          item.email === cleanEmail &&
          item.id !== admin.id
      );

      if (emailExists) {
        return {
          success: false,
          message: "This email is already registered.",
        };
      }

      const updatedAdmin = {
        ...admin,
        name: cleanName,
        email: cleanEmail,
        image:
          updatedDetails.image !== undefined
            ? updatedDetails.image
            : admin.image || "",
      };

      // Update registered admin record
      setAdmins((prev) =>
        prev.map((item) =>
          item.id === admin.id
            ? {
                ...item,
                name: updatedAdmin.name,
                email: updatedAdmin.email,
                image: updatedAdmin.image,
              }
            : item
        )
      );

      // Update current session
      setAdmin(updatedAdmin);

      return {
        success: true,
        message: "Profile updated successfully!",
      };
    },
    [admin, admins]
  );

  // Logout admin
  const logoutAdmin = useCallback(() => {
    setAdmin(null);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        admins,
        isAuthenticated: Boolean(admin),
        registerAdmin,
        loginAdmin,
        updateAdminProfile,
        logoutAdmin,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};