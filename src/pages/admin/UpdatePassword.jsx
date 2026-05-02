function UpdatePassword() {
  return (
    <div>
      <h1>Update Password</h1>

      <div style={{ maxWidth: "400px", marginTop: "20px" }}>
        <input type="password" placeholder="Old Password" style={{ width: "100%", marginBottom: "10px" }} />
        <input type="password" placeholder="New Password" style={{ width: "100%", marginBottom: "10px" }} />

        <button style={{
          padding: "10px",
          background: "#111",
          color: "#fff",
          border: "none"
        }}>
          Update
        </button>
      </div>
    </div>
  );
}

export default UpdatePassword;