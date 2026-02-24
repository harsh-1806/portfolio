import Link from 'next/link';
import styles from './BlogCard.module.css';

export default function BlogCard({ post, ...props }) {
    return (
        <Link href={`/blog/${post.slug}`} className={styles.card} {...props}>
            <span className={styles.date}>{post.date}</span>
            <h3 className={styles.title}>{post.title}</h3>
            <p className={styles.excerpt}>{post.excerpt}</p>
            {post.tags && (
                <div className={styles.tags}>
                    {post.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>
                            #{tag}
                        </span>
                    ))}
                </div>
            )}
        </Link>
    );
}
