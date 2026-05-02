import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import BlogCard from "../components/BlogCard";

function Home() {
  const blogs = [
    {
      id: 1,
      title: "AI in 2026",
      desc: "How AI is transforming industries worldwide.",
      image: "https://via.placeholder.com/300"
    },
    {
      id: 2,
      title: "Future of Tech",
      desc: "Trends you should watch today.",
      image: "https://via.placeholder.com/300"
    },
    {
      id: 3,
      title: "Web Development",
      desc: "Modern tools and frameworks explained.",
      image: "https://via.placeholder.com/300"
    }
  ];

  return (
    <>
      <Navbar />
      <Hero />

      <section style={{ padding: "30px" }}>
        <h2>Recent Posts</h2>

        <div style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap"
        }}>
          {blogs.map(blog => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;