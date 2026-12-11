import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import { useContext } from "react";

import MainLayout from "./components/MainLayout";

import Dashboard from "./pages/Dashboard";
import DeveloperSearch from "./pages/DeveloperSearch";
import DeveloperProfile from "./pages/DeveloperProfile";
import RepositoryExplorer from "./pages/RepositoryExplorer";
import Favorites from "./pages/Favorites";
import Compare from "./pages/Compare";
import Settings from "./pages/Settings";

import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminProfile from "./pages/AdminProfile";

import { AdminAuthContext } from "./context/AdminAuthContext";

// Protect application pages
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useContext(AdminAuthContext);
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}

function App() {
  return (
    <Routes>

      {/* Admin Authentication Pages */}
      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      <Route
        path="/admin/register"
        element={<AdminRegister />}
      />

      {/* Protected Application Pages */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/search"
          element={<DeveloperSearch />}
        />

        <Route
          path="/developer/:username"
          element={<DeveloperProfile />}
        />

        <Route
          path="/repositories"
          element={<RepositoryExplorer />}
        />

        <Route
          path="/repositories/:username"
          element={<RepositoryExplorer />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />

        <Route
          path="/compare"
          element={<Compare />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

        <Route
          path="/admin/profile"
          element={<AdminProfile />}
        />

      </Route>

      {/* Redirect unknown routes */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default App;