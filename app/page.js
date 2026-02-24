import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import BlogGlimpse from "./components/BlogGlimpse";
import Social from "./components/Social";
import Footer from "./components/Footer";
import { getAllPosts } from "./lib/blog";

export default function Home() {
  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <BlogGlimpse posts={posts} />
        <Social />
      </main>
      <Footer />
    </>
  );
}
