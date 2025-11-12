import React, { useEffect, useState } from "react";
import axios from "axios";

const TOKEN = localStorage.getItem("token");

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/users", {
      headers: { Authorization: `Bearer ${TOKEN}` },
    }).then(res => setUsers(res.data));
  }, []);
  return (
    <div>
      <h2>All Users</h2>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.name} ({u.username}) - {u.email} - role: {u.role}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminUsers;