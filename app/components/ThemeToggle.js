"use client";
import { useTheme } from "./ThemeProvider";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            className={styles.toggle}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
            <span className={`${styles.icon} ${theme === "dark" ? styles.active : ""}`}>
                ☀️
            </span>
            <span className={`${styles.icon} ${theme === "light" ? styles.active : ""}`}>
                🌙
            </span>
        </button>
    );
}
