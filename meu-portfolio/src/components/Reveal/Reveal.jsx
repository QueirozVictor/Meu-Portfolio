import { useEffect, useRef, useState } from "react";

/**
 * Faz o conteúdo surgir suavemente quando entra na tela.
 * Usa IntersectionObserver, que funciona em todos os navegadores atuais (inclusive Safari/iOS).
 */
export default function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...props }) {
    const ref = useRef(null);
    const [visivel, setVisivel] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisivel(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            className={`reveal ${visivel ? "is-visible" : ""} ${className}`}
            style={{ "--delay": `${delay}ms`, ...style }}
            {...props}
        >
            {children}
        </Tag>
    );
}
