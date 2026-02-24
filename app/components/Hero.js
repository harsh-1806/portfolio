"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./Hero.module.css";

const ROLES = [
    "Backend Engineer",
    "Systems Thinker",
    "Problem Solver",
    "Open Source Enthusiast",
    "CS Fundamentals Geek",
];

const CODE_SNIPPETS = [
    'fn main() {\n  println!("Hello, world!");\n}',
    'SELECT * FROM engineers\nWHERE passion = true\nORDER BY skill DESC;',
    'git commit -m "ship it 🚀"',
    'docker build -t portfolio .',
    'while (true) {\n  learn();\n  build();\n  repeat();\n}',
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        const currentRole = ROLES[roleIndex];

        if (!isDeleting && displayText === currentRole) {
            timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && displayText === "") {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % ROLES.length);
        } else {
            const speed = isDeleting ? 40 : 80;
            timeoutRef.current = setTimeout(() => {
                setDisplayText(
                    isDeleting
                        ? currentRole.substring(0, displayText.length - 1)
                        : currentRole.substring(0, displayText.length + 1)
                );
            }, speed);
        }

        return () => clearTimeout(timeoutRef.current);
    }, [displayText, isDeleting, roleIndex]);

    return (
        <section className={styles.hero} id="hero">
            {/* Floating code snippets */}
            <div className={styles.codeSnippets} aria-hidden="true">
                {CODE_SNIPPETS.map((snippet, i) => (
                    <div
                        key={i}
                        className={styles.snippet}
                        style={{
                            "--delay": `${i * 1.5}s`,
                            "--x": `${10 + i * 18}%`,
                            "--y": `${15 + ((i * 23) % 60)}%`,
                        }}
                    >
                        <pre>{snippet}</pre>
                    </div>
                ))}
            </div>

            {/* Gradient orbs */}
            <div className={styles.orb1} aria-hidden="true" />
            <div className={styles.orb2} aria-hidden="true" />

            <div className={styles.content}>
                <div className={styles.greeting}>
                    <span className={styles.wave}>👋</span>
                    <span className={styles.greetText}>Hey there, I&apos;m</span>
                </div>

                <h1 className={styles.name}>Harsh</h1>

                <div className={styles.roleContainer}>
                    <span className={styles.rolePrefix}>&gt; </span>
                    <span className={styles.role}>{displayText}</span>
                    <span className={styles.caret}>|</span>
                </div>

                <p className={styles.tagline}>
                    I build <span className={styles.highlight}>robust backend systems</span>,
                    obsess over <span className={styles.highlight}>data structures & algorithms</span>,
                    and turn complex problems into elegant solutions.
                </p>

                <div className={styles.actions}>
                    <a href="#projects" className={styles.btnPrimary}>
                        <span className={styles.btnIcon}>⚡</span>
                        View Projects
                    </a>
                    <a href="#social" className={styles.btnSecondary}>
                        <span className={styles.btnIcon}>📬</span>
                        Get in Touch
                    </a>
                </div>

                <div className={styles.scrollHint}>
                    <span className={styles.scrollText}>scroll down</span>
                    <div className={styles.scrollLine} />
                </div>
            </div>
        </section>
    );
}
