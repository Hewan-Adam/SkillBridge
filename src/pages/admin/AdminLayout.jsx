import { Link, Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* SIDEBAR */}
      <div style={{
        width: "220px",
        background: "#111",
        color: "#fff",
        padding: "20px"
      }}>
        <h2>Admin Panel</h2>

        <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <Link to="/admin" style={{ color: "#fff" }}>Dashboard</Link>
          <Link to="/admin/add" style={{ color: "#fff" }}>Add Blog</Link>
          <Link to="/admin/password" style={{ color: "#fff" }}>Update Password</Link>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ flex: 1, padding: "30px" }}>
        <Outlet />  {/* 🔥 THIS SHOWS CHILD PAGES */}
      </div>

    </div>
  );
}

export default AdminLayout;