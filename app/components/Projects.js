"use client";
import styles from "./Projects.module.css";
import useReveal from "../hooks/useReveal";

const PROJECTS = [
    {
        title: "DistributedKV",
        description:
            "A distributed key-value store built from scratch with Raft consensus, supporting consistent hashing and automatic sharding across nodes.",
        tags: ["Go", "Raft", "gRPC", "Distributed Systems"],
        github: "https://github.com",
        live: null,
        emoji: "🗄️",
    },
    {
        title: "API Gateway",
        description:
            "High-performance API gateway with rate limiting, circuit breaker patterns, JWT auth, and request/response transformation middleware.",
        tags: ["Go", "Redis", "Docker", "REST"],
        github: "https://github.com",
        live: "https://example.com",
        emoji: "🚪",
    },
    {
        title: "TaskQueue",
        description:
            "Reliable distributed task queue with retry logic, dead letter queues, priority scheduling, and real-time monitoring dashboard.",
        tags: ["Python", "Redis", "PostgreSQL", "WebSocket"],
        github: "https://github.com",
        live: null,
        emoji: "📋",
    },
    {
        title: "LogStream",
        description:
            "Real-time log aggregation and analysis pipeline processing millions of events/sec with full-text search and alerting capabilities.",
        tags: ["Go", "Kafka", "Elasticsearch", "Grafana"],
        github: "https://github.com",
        live: null,
        emoji: "📊",
    },
    {
        title: "AuthForge",
        description:
            "OAuth 2.0 / OpenID Connect implementation with PKCE, MFA support, session management, and role-based access control.",
        tags: ["Node.js", "PostgreSQL", "JWT", "Security"],
        github: "https://github.com",
        live: "https://example.com",
        emoji: "🔐",
    },
    {
        title: "CodeBench",
        description:
            "Online code execution sandbox supporting 10+ languages with resource-isolated Docker containers and real-time output streaming.",
        tags: ["Go", "Docker", "WebSocket", "React"],
        github: "https://github.com",
        live: "https://example.com",
        emoji: "🧪",
    },
];

export default function Projects() {
    const sectionRef = useReveal(0.05);

    return (
        <section id="projects" ref={sectionRef}>
            <div className="section-inner">
                <div className="reveal">
                    <p className="section-label">Projects</p>
                    <h2 className="section-title">
                        Things I&apos;ve built
                        <span style={{ color: "var(--accent-cyan)" }}>.</span>
                    </h2>
                </div>

                <div className={`${styles.grid} stagger`}>
                    {PROJECTS.map((project) => (
                        <article key={project.title} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <span className={styles.emoji}>{project.emoji}</span>
                                <div className={styles.cardLinks}>
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.cardLink}
                                            aria-label={`${project.title} GitHub`}
                                        >
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" /></svg>
                                        </a>
                                    )}
                                    {project.live && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.cardLink}
                                            aria-label={`${project.title} Live`}
                                        >
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" /><polyline points="15,3 21,3 21,9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                                        </a>
                                    )}
                                </div>
                            </div>

                            <h3 className={styles.cardTitle}>{project.title}</h3>
                            <p className={styles.cardDesc}>{project.description}</p>

                            <div className={styles.tags}>
                                {project.tags.map((tag) => (
                                    <span key={tag} className={styles.tag}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
