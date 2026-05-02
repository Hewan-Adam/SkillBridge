import { Link } from "react-router-dom";

function BlogCard({ id, title, desc, image }) {
  return (
    <div style={{
      width: "300px",
      borderRadius: "10px",
      overflow: "hidden",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      <img src={image} alt="" style={{ width: "100%" }} />

      <div style={{ padding: "15px" }}>
        <h3>{title}</h3>
        <p>{desc}</p>

        <Link to={`/blog/${id}`}>
          <button style={{
            marginTop: "10px",
            padding: "8px 15px",
            background: "#111",
            color: "#fff",
            border: "none"
          }}>
            Read More
          </button>
        </Link>
      </div>
    </div>
  );
}

export default BlogCard;