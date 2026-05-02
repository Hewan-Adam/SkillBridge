function Dashboard() {
  const blogs = [
    { id: 1, title: "AI Future" },
    { id: 2, title: "Tech Trends" },
    { id: 3, title: "Web Dev" }
  ];

  return (
    <div>
      <h1>Dashboard</h1>

      <h3 style={{ marginTop: "20px" }}>All Blogs</h3>

      <table border="1" cellPadding="10" style={{ marginTop: "10px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {blogs.map(blog => (
            <tr key={blog.id}>
              <td>{blog.id}</td>
              <td>{blog.title}</td>
              <td>
                <button>Edit</button>{" "}
                <button style={{ color: "red" }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;