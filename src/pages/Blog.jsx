import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BlogCard from "../components/BlogCard";

function Blog() {
  const blogs = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    title: `Blog Post ${i + 1}`,
    desc: "This is a sample blog description.",
    image: "https://via.placeholder.com/300"
  }));

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>Explore All Blogs</h1>

        <div style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap"
        }}>
          {blogs.map(blog => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Blog;