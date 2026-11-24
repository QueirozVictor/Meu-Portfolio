import Linkedin from '../../assets/icons/linkedin.webp';
import GitHub from '../../assets/icons/github.webp';
import styles from './Footer.module.css';

export default function Footer (){
    return(
        <footer className={styles.footer}>
            <a href="#sobre" className={styles.footer_title}>
                <h2 className={styles.footer_title}>VQ.</h2>
            </a>
            <p className={styles.footer_desc}>© 2026 Victor Queiroz. Todos os direitos reservados.</p>
        </footer>
    )
};