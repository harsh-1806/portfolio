import { getAllPosts } from '../lib/blog';
import BlogCard from '../components/BlogCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import gridStyles from '../components/Projects.module.css';
import styles from './blog.module.css';

export default function BlogPage() {
    const posts = getAllPosts();

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <div className="section-inner">
                    <header style={{ marginBottom: '48px' }}>
                        <h1 className={styles.heading}>Blog</h1>
                        <p className={styles.subtitle}>
                            Thoughts, tutorials, and snippets on web development, AI, and design.
                        </p>
                    </header>

                    <div className={gridStyles.grid}>
                        {posts.map((post) => (
                            <BlogCard key={post.slug} post={post} />
                        ))}
                    </div>

                    {posts.length === 0 && (
                        <div className={styles.empty}>
                            No blog posts found. Stay tuned!
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
}
