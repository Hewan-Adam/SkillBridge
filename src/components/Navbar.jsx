import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 30px",
      background: "#111",
      color: "#fff"
    }}>
      <h2>THE BLOG</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "#fff" }}>Home</Link>
        <Link to="/blog" style={{ color: "#fff" }}>Blog</Link>
        <Link to="/contact" style={{ color: "#fff" }}>Contact</Link>
        <Link to="/admin" style={{ color: "#ff4d4d" }}>Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;