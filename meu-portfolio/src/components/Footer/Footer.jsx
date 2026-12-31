import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={`container ${styles.footer}`}>
            <span className={styles.footer_copy}>
                <span className="grad">VQ.</span> © {new Date().getFullYear()} Victor Queiroz
            </span>
            <nav className={styles.footer_links} aria-label="Redes">
                <a href="https://www.linkedin.com/in/victor-queiroz-a80abb1b5/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://github.com/QueirozVictor" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="#topo">Topo ↑</a>
            </nav>
        </footer>
    );
}
