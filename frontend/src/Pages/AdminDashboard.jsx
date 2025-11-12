import React from "react";
import { Link, Outlet } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <nav>
        <Link to="food">Manage Food</Link> |{" "}
        <Link to="users">View Users</Link> |{" "}
        <Link to="orders">View Orders</Link>
      </nav>
      <Outlet />
    </div>
  );
};

export default AdminDashboard;