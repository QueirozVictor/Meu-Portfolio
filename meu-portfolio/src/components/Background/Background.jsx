import { useCallback, useRef } from "react";
import useScrollProgress from "../../hooks/useScrollProgress";
import style from "./Background.module.css";

// Fundo decorativo com efeito parallax: os brilhos se movem em velocidades diferentes ao rolar.
export default function Background() {
    const blobA = useRef(null);
    const blobB = useRef(null);

    const parallax = useCallback((y) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (blobA.current) blobA.current.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
        if (blobB.current) blobB.current.style.transform = `translate3d(0, ${y * -0.2}px, 0)`;
    }, []);

    useScrollProgress(parallax);

    return (
        <div className={style.bg} aria-hidden="true">
            <div ref={blobA} className={style.layer_a}>
                <div className={`${style.blob} ${style.blob_cyan}`} />
            </div>
            <div ref={blobB} className={style.layer_b}>
                <div className={`${style.blob} ${style.blob_blue}`} />
            </div>
            <div className={style.grid} />
        </div>
    );
}
