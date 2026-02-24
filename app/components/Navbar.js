"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
    { label: "about", href: "/#about" },
    { label: "projects", href: "/#projects" },
    { label: "blog", href: "/#blog-glimpse" },
    { label: "social", href: "/#social" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleNavClick = () => setMenuOpen(false);

    return (
        <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
            <div className={styles.inner}>
                <a href="#" className={styles.logo}>
                    <span className={styles.prompt}>harsh</span>
                    <span className={styles.at}>@</span>
                    <span className={styles.machine}>portfolio</span>
                    <span className={styles.path}> ~</span>
                    <span className={styles.cursor}>$</span>
                    <span className={styles.blink}>_</span>
                </a>

                <button
                    className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span />
                    <span />
                    <span />
                </button>

                <ul className={`${styles.links} ${menuOpen ? styles.menuOpen : ""}`}>
                    {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={styles.link}
                                onClick={handleNavClick}
                            >
                                <span className={styles.linkSlash}>/</span>
                                {link.label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Link href="/#social" className={styles.cta} onClick={handleNavClick}>
                            contact()
                        </Link>
                    </li>
                    <li>
                        <ThemeToggle />
                    </li>
                </ul>
            </div>
        </nav>
    );
}
