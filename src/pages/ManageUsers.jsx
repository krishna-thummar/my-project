// import React, { useEffect, useState } from "react";
// import Sidebar from "../components/sidebar";
// import Navbar from "../components/Navbar";
// import { getUsers, deleteUser } from "../api/index";

// export default function ManageUsers() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const data = await getUsers();
//         const normalUsers = data.filter(u => u.role === "user"); // only show normal users
//         setUsers(normalUsers);
//       } catch (err) {
//         console.error("Failed to fetch users:", err);
//       }
//     };
//     fetchUsers();
//   }, []);

//   const handleDelete = async (userId) => {
//     if (!window.confirm("Are you sure you want to delete this user?")) return;

//     try {
//       await deleteUser(userId);
//       setUsers(users.filter(u => u.id !== userId));
//     } catch (err) {
//       console.error("Failed to delete user:", err);
//     }
//   };

//   return (
//     <div style={{ display: "flex" }}>
//       <Sidebar />
//       <div style={{ marginLeft: 220, width: "100%" }}>
//         <Navbar title="Manage Users" />
//         <div style={{ padding: 20 }}>
//           <h2>All Users</h2>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr>
//                 <th style={{ border: "1px solid #ccc", padding: 8 }}>ID</th>
//                 <th style={{ border: "1px solid #ccc", padding: 8 }}>Name</th>
//                 <th style={{ border: "1px solid #ccc", padding: 8 }}>Email</th>
//                 <th style={{ border: "1px solid #ccc", padding: 8 }}>Role</th>
//                 <th style={{ border: "1px solid #ccc", padding: 8 }}>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {users.map(user => (
//                 <tr key={user.id}>
//                   <td style={{ border: "1px solid #ccc", padding: 8 }}>{user.id}</td>
//                   <td style={{ border: "1px solid #ccc", padding: 8 }}>{user.name}</td>
//                   <td style={{ border: "1px solid #ccc", padding: 8 }}>{user.email}</td>
//                   <td style={{ border: "1px solid #ccc", padding: 8 }}>{user.role}</td>
//                   <td style={{ border: "1px solid #ccc", padding: 8 }}>
//                     <button
//                       style={{ background: "#ef4444", color: "#fff", padding: "4px 8px", border: "none", borderRadius: 4 }}
//                       onClick={() => handleDelete(user.id)}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//               {users.length === 0 && (
//                 <tr>
//                   <td colSpan={5} style={{ textAlign: "center", padding: 8 }}>No users found.</td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";   // FIXED: Folder name case
import Navbar from "../components/Navbar";
import { getUsers, deleteUser } from "../api/index";

export default function ManageUser() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.error("Error loading users:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      loadUsers(); // refresh table
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: 220, width: "100%" }}>
        <Navbar title="Manage Users" />

        <div style={{ padding: 20 }}>
          <h2>User List</h2>

          {users.length === 0 ? (
            <p>No users found.</p>
          ) : (
            <table border="1" width="100%" cellPadding="10">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Delete</th>
                </tr>
              </thead>

              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.role}</td>
                    <td>
                      <button
                        style={{ background: "red", color: "white" }}
                        onClick={() => handleDelete(u.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>
      </div>
    </div>
  );
}

