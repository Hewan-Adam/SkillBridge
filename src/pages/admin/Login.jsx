function Login() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#f4f4f4"
    }}>
      <div style={{
        padding: "30px",
        background: "#fff",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        width: "300px"
      }}>
        <h2>Admin Login</h2>

        <input placeholder="Email" style={{ width: "100%", margin: "10px 0" }} />
        <input type="password" placeholder="Password" style={{ width: "100%", margin: "10px 0" }} />

        <button style={{
          width: "100%",
          padding: "10px",
          background: "#111",
          color: "#fff",
          border: "none"
        }}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;