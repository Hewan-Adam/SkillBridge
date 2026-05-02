function AddBlog() {
  return (
    <div>
      <h1>Add New Blog</h1>

      <div style={{ maxWidth: "500px", marginTop: "20px" }}>
        <input placeholder="Title" style={{ width: "100%", marginBottom: "10px" }} />
        <input placeholder="Image URL" style={{ width: "100%", marginBottom: "10px" }} />
        <textarea placeholder="Content" style={{ width: "100%", height: "150px", marginBottom: "10px" }} />

        <button style={{
          padding: "10px",
          background: "#111",
          color: "#fff",
          border: "none"
        }}>
          Publish Blog
        </button>
      </div>
    </div>
  );
}

export default AddBlog;