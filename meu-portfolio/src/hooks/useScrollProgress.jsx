import { useEffect } from "react";

/**
 * Chama `onScroll(scrollY, progresso)` a cada quadro de rolagem, usando requestAnimationFrame
 * para manter a animação fluida (sem re-render do React).
 */
export default function useScrollProgress(onScroll) {
    useEffect(() => {
        let ticking = false;

        function atualizar() {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const y = window.scrollY;
            onScroll(y, max > 0 ? y / max : 0);
            ticking = false;
        }

        function handle() {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(atualizar);
            }
        }

        atualizar();
        window.addEventListener("scroll", handle, { passive: true });
        window.addEventListener("resize", handle);
        return () => {
            window.removeEventListener("scroll", handle);
            window.removeEventListener("resize", handle);
        };
    }, [onScroll]);
}
