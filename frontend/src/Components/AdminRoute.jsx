import React from "react";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  // Adjust these lines to how you store user info (JWT, context, etc.)
  const user = JSON.parse(localStorage.getItem("user"));
  // user.role should be 'admin'
  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }
  return children;
};

export default AdminRoute;