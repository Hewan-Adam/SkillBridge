import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function SingleBlog() {
  const { id } = useParams();

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>Blog Title #{id}</h1>

        <img
          src="https://via.placeholder.com/800x300"
          alt=""
          style={{ width: "100%", margin: "20px 0" }}
        />

        <p>
          This is a detailed blog post. You can write paragraphs, add images,
          and explain your topic in depth. This page represents the full
          content of a selected blog.
        </p>

        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <Footer />
    </>
  );
}

export default SingleBlog;