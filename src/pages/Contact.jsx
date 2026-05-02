import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>Contact Us</h1>
        <p>Have questions? Reach out to us.</p>

        <div style={{ maxWidth: "400px" }}>
          <input placeholder="Name" style={{ width: "100%", margin: "10px 0" }} />
          <input placeholder="Email" style={{ width: "100%", margin: "10px 0" }} />
          <textarea placeholder="Message" style={{ width: "100%", margin: "10px 0" }} />

          <button style={{
            padding: "10px",
            background: "#111",
            color: "#fff",
            border: "none"
          }}>
            Send Message
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Contact;