import { Navigate, useLocation } from "react-router-dom";
import PropTypes from "prop-types";

function CheckAuth({ isAuthenticated, user, children }) {
  const location = useLocation();

  // Root path redirection
  if (location.pathname === "/") {
    if (!isAuthenticated) return <Navigate to="/auth/login" />;
    if (user?.role === "admin") return <Navigate to="/admin/dashboard" />;
    if (user?.role === "manager") return <Navigate to="/manager/dashboard" />;
    return <Navigate to="/shop/home" />;
  }

  // Not authenticated → force login (except auth pages)
  if (
    !isAuthenticated &&
    !location.pathname.includes("/login") &&
    !location.pathname.includes("/register")
  ) {
    return <Navigate to="/auth/login" />;
  }

  // ==================== NEW LOGIC FOR AUTH PAGES ====================
  // Already authenticated users on auth pages
  if (isAuthenticated && location.pathname.includes("/login")) {
    // Always redirect from login page
    if (user?.role === "admin") return <Navigate to="/admin/dashboard" />;
    if (user?.role === "manager") return <Navigate to="/manager/dashboard" />;
    return <Navigate to="/shop/home" />;
  }

  if (isAuthenticated && location.pathname.includes("/register")) {
    // Allow admin & manager to access register page (to create new clients)
    if (user?.role === "admin" || user?.role === "manager") {
      return <>{children}</>; // ← IMPORTANT: allow access
    }
    // Normal users are redirected
    return <Navigate to="/shop/home" />;
  }
  // ================================================================

  // Role-based protection
  if (
    isAuthenticated &&
    user?.role !== "admin" &&
    location.pathname.includes("/admin")
  ) {
    return <Navigate to="/unauth-page" />;
  }

  if (
    isAuthenticated &&
    user?.role === "admin" &&
    location.pathname.includes("/shop")
  ) {
    return <Navigate to="/admin/dashboard" />;
  }

  // Manager protection
  if (
    isAuthenticated &&
    user?.role !== "manager" &&
    location.pathname.includes("/manager")
  ) {
    return <Navigate to="/unauth-page" />;
  }

  if (
    isAuthenticated &&
    user?.role === "manager" &&
    (location.pathname.includes("/admin") ||
      location.pathname.includes("/shop"))
  ) {
    return <Navigate to="/manager/dashboard" />;
  }

  return <>{children}</>;
}

CheckAuth.propTypes = {
  isAuthenticated: PropTypes.bool.isRequired,
  user: PropTypes.shape({
    role: PropTypes.string,
  }),
  children: PropTypes.node.isRequired,
};

export default CheckAuth;
