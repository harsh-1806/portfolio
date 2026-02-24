import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.line}>
                    <span className={styles.prompt}>harsh@portfolio ~$</span>
                    <span className={styles.cmd}> exit</span>
                </div>
                <div className={styles.line}>
                    <span className={styles.output}>Connection closed. Thanks for visiting! 👋</span>
                </div>
                <div className={styles.divider} />
                <div className={styles.bottom}>
                    <span className={styles.copy}>
                        &copy; {new Date().getFullYear()} Harsh. Built with Next.js
                    </span>
                    <span className={styles.version}>v1.0.0</span>
                </div>
            </div>
        </footer>
    );
}
