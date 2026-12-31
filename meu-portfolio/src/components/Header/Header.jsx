import { useCallback, useRef } from "react";
import useScrollProgress from "../../hooks/useScrollProgress";
import style from "./Header.module.css";

export default function Header() {
    const barRef = useRef(null);

    const atualizarBarra = useCallback((_, progresso) => {
        if (barRef.current) barRef.current.style.transform = `scaleX(${progresso})`;
    }, []);

    useScrollProgress(atualizarBarra);

    return (
        <header className={style.header}>
            <div className={style.header_inner}>
                <a href="#topo" className={`${style.header_logo} grad`} aria-label="Victor Queiroz — início">
                    VQ.
                </a>

                <nav className={style.header_nav} aria-label="Navegação principal">
                    <a className={style.header_link} href="#habilidades">Habilidades</a>
                    <a className={style.header_link} href="#projetos">Projetos</a>
                    <a className={`btn btn-primary ${style.header_cta}`} href="#contato">Contato</a>
                </nav>
            </div>
            <div ref={barRef} className={style.header_progress} aria-hidden="true" />
        </header>
    );
}
