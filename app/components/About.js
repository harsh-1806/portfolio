"use client";
import styles from "./About.module.css";
import useReveal from "../hooks/useReveal";

const SKILLS = [
    { name: "Go", icon: "🔷" },
    { name: "Python", icon: "🐍" },
    { name: "Node.js", icon: "🟢" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "Redis", icon: "🔴" },
    { name: "Docker", icon: "🐳" },
    { name: "Kubernetes", icon: "☸️" },
    { name: "AWS", icon: "☁️" },
    { name: "gRPC", icon: "⚡" },
    { name: "Git", icon: "📦" },
    { name: "Linux", icon: "🐧" },
    { name: "REST APIs", icon: "🔗" },
];

const STATS = [
    { value: "3+", label: "Years Experience" },
    { value: "20+", label: "Projects Built" },
    { value: "10K+", label: "Lines of Code" },
    { value: "∞", label: "Cups of Coffee" },
];

const TERMINAL_LINES = [
    { prompt: true, text: "cat about.txt" },
    { prompt: false, text: "" },
    {
        prompt: false,
        text: "I'm a backend engineer who thrives on building",
    },
    {
        prompt: false,
        text: "scalable, performant systems. With a deep love for",
    },
    {
        prompt: false,
        text: "computer science fundamentals — from data structures",
    },
    {
        prompt: false,
        text: "and algorithms to system design — I approach every",
    },
    {
        prompt: false,
        text: "problem with first-principles thinking.",
    },
    { prompt: false, text: "" },
    {
        prompt: false,
        text: "When I'm not coding, I'm diving into distributed",
    },
    {
        prompt: false,
        text: "systems papers, contributing to open source, or",
    },
    {
        prompt: false,
        text: "writing technical blog posts to share knowledge.",
    },
];

export default function About() {
    const sectionRef = useReveal();

    return (
        <section id="about" ref={sectionRef}>
            <div className="section-inner">
                <div className="reveal">
                    <p className="section-label">About</p>
                    <h2 className="section-title">
                        Who am I<span style={{ color: "var(--accent-cyan)" }}>?</span>
                    </h2>
                </div>

                <div className={styles.grid}>
                    {/* Terminal window */}
                    <div className={`${styles.terminal} reveal`}>
                        <div className={styles.terminalHeader}>
                            <div className={styles.dots}>
                                <span className={styles.dot} style={{ background: "#ff5f56" }} />
                                <span className={styles.dot} style={{ background: "#ffbd2e" }} />
                                <span className={styles.dot} style={{ background: "#27c93f" }} />
                            </div>
                            <span className={styles.terminalTitle}>about.txt — bash</span>
                        </div>
                        <div className={styles.terminalBody}>
                            {TERMINAL_LINES.map((line, i) => (
                                <div key={i} className={styles.termLine}>
                                    {line.prompt && (
                                        <span className={styles.termPrompt}>harsh@dev ~$ </span>
                                    )}
                                    <span className={line.prompt ? styles.termCmd : styles.termOutput}>
                                        {line.text}
                                    </span>
                                </div>
                            ))}
                            <div className={styles.termLine}>
                                <span className={styles.termPrompt}>harsh@dev ~$ </span>
                                <span className={styles.termCursor}>_</span>
                            </div>
                        </div>
                    </div>

                    {/* Skills */}
                    <div className={styles.right}>
                        <h3 className={`${styles.skillsTitle} reveal`}>
                            <span style={{ color: "var(--accent-amber)" }}>const</span> techStack ={" "}
                            <span style={{ color: "var(--accent-cyan)" }}>[</span>
                        </h3>
                        <div className={`${styles.skills} stagger`}>
                            {SKILLS.map((skill) => (
                                <div key={skill.name} className={styles.skillCard}>
                                    <span className={styles.skillIcon}>{skill.icon}</span>
                                    <span className={styles.skillName}>{skill.name}</span>
                                </div>
                            ))}
                        </div>
                        <h3 className={`${styles.skillsClose} reveal`}>
                            <span style={{ color: "var(--accent-cyan)" }}>]</span>;
                        </h3>
                    </div>
                </div>

                {/* Stats */}
                <div className={`${styles.stats} stagger`}>
                    {STATS.map((stat) => (
                        <div key={stat.label} className={styles.stat}>
                            <span className={styles.statValue}>{stat.value}</span>
                            <span className={styles.statLabel}>{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
