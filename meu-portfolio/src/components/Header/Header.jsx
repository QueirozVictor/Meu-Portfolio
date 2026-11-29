import { useState } from "react";
import style from "./Header.module.css";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    function toggleMenu() {
        setMenuOpen(!menuOpen);
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <header className={style.header}>
            <h1 className={style.header_title}>VQ.</h1>

            <button
                className={`${style.header_toggle} ${menuOpen ? style.active : ""}`}
                onClick={toggleMenu}
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={menuOpen}
                aria-controls="main-navigation"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <nav
                className={`${style.header_nav} ${menuOpen ? style.open : ""}`}
            >

                <a className={style.header_nav_link} href="#sobre" onClick={closeMenu}>
                    Sobre
                </a>

                <a className={style.header_nav_link} href="#projetos" onClick={closeMenu}>
                    Projetos
                </a>

                <a className={style.header_nav_link} href="#habilidades" onClick={closeMenu}>
                    Habilidades
                </a>

                <a className={style.header_nav_link} href="#contato" onClick={closeMenu}>
                    Contato
                </a>
            </nav>
        </header>
    );
}