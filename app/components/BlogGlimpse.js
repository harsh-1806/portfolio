"use client";
import styles from "./BlogGlimpse.module.css";
import BlogCard from "./BlogCard";
import Link from "next/link";
import useReveal from "../hooks/useReveal";

export default function BlogGlimpse({ posts }) {
    const sectionRef = useReveal(0.05);

    if (!posts || posts.length === 0) return null;

    return (
        <section id="blog-glimpse" ref={sectionRef}>
            <div className="section-inner">
                <div className="reveal">
                    <p className="section-label">Blog</p>
                    <div className={styles.header}>
                        <h2 className={`section-title ${styles.title}`}>
                            Latest thoughts
                            <span className={styles.accent}>.</span>
                        </h2>
                        <Link href="/blog" rel="noopener noreferrer" className={styles.viewAll}>
                            View all posts →
                        </Link>
                    </div>
                </div>

                <div className={`${styles.grid} stagger`}>
                    {posts.slice(0, 3).map((post) => (
                        <div key={post.slug} className={styles.cardWrapper}>
                            <BlogCard post={post} target="_blank" rel="noopener noreferrer" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
