function Hero() {
  return (
    <div style={{
      padding: "80px 30px",
      background: "linear-gradient(to right, #1e1e1e, #333)",
      color: "#fff",
      textAlign: "center"
    }}>
      <h1 style={{ fontSize: "40px" }}>
        How AI Will Change The Future
      </h1>
      <p style={{ margin: "20px 0" }}>
        Discover insights, trends, and ideas shaping tomorrow.
      </p>
      <button style={{
        padding: "10px 20px",
        background: "#ff4d4d",
        border: "none",
        color: "#fff",
        cursor: "pointer"
      }}>
        Read More
      </button>
    </div>
  );
}

export default Hero;