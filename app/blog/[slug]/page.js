import { getPostBySlug, getAllPosts } from '../../lib/blog';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';
import styles from './post.module.css';

export async function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPostPage({ params }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        return <div>Post not found</div>;
    }

    return (
        <>
            <Navbar />
            <main className={styles.page}>
                <Link href="/blog" className={styles.backLink}>
                    ← Back to Blog
                </Link>

                <article>
                    <header className={styles.header}>
                        <span className={styles.date}>{post.frontmatter.date}</span>
                        <h1 className={styles.title}>{post.frontmatter.title}</h1>
                        <div className={styles.tags}>
                            {post.frontmatter.tags?.map((tag) => (
                                <span key={tag} className={styles.tag}>
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </header>

                    <div className={styles.content}>
                        <ReactMarkdown rehypePlugins={[rehypeRaw]}>
                            {post.content}
                        </ReactMarkdown>
                    </div>
                </article>
            </main>
            <Footer />
        </>
    );
}
