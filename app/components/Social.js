"use client";
import styles from "./Social.module.css";
import useReveal from "../hooks/useReveal";

const SOCIALS = [
    {
        name: "GitHub",
        href: "https://github.com",
        description: "Open source contributions & projects",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
            </svg>
        ),
        color: "#f0f6fc",
    },
    {
        name: "LinkedIn",
        href: "https://linkedin.com",
        description: "Professional network & experience",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
            </svg>
        ),
        color: "#0a66c2",
    },
    {
        name: "Twitter / X",
        href: "https://x.com",
        description: "Thoughts on tech & engineering",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4l11.733 16h4.267l-11.733-16z" />
                <path d="M4 20l6.768-6.768m2.46-2.46l6.772-6.772" />
            </svg>
        ),
        color: "#e7e9ea",
    },
    {
        name: "Email",
        href: "mailto:harsh@example.com",
        description: "Drop me a message anytime",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
            </svg>
        ),
        color: "#00e5ff",
    },
];

export default function Social() {
    const sectionRef = useReveal();

    return (
        <section id="social" ref={sectionRef}>
            <div className="section-inner">
                <div className="reveal">
                    <p className="section-label">Connect</p>
                    <h2 className="section-title">
                        Let&apos;s talk
                        <span style={{ color: "var(--accent-green)" }}>.</span>
                    </h2>
                </div>

                <div className={`${styles.intro} reveal`}>
                    <div className={styles.terminalLine}>
                        <span className={styles.prompt}>harsh@dev ~$</span>
                        <span className={styles.cmd}> echo &quot;Open to opportunities &amp; collaboration&quot;</span>
                    </div>
                    <p className={styles.introText}>
                        Whether it&apos;s a new role, an interesting project, or just a tech discussion —
                        I&apos;m always up for a conversation. Pick your preferred channel below.
                    </p>
                </div>

                <div className={`${styles.grid} stagger`}>
                    {SOCIALS.map((social) => (
                        <a
                            key={social.name}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.card}
                            style={{ "--social-color": social.color }}
                        >
                            <div className={styles.iconWrap}>{social.icon}</div>
                            <div className={styles.cardContent}>
                                <h3 className={styles.cardName}>{social.name}</h3>
                                <p className={styles.cardDesc}>{social.description}</p>
                            </div>
                            <span className={styles.cardArrow}>→</span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
