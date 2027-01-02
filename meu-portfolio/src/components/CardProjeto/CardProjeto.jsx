import { useEffect, useRef } from 'react';
import style from './CardProjeto.module.css';

// Cada card "gruda" na tela ao rolar e o próximo desliza por cima (efeito de pilha).
// Se o card for mais alto que a tela (comum no mobile), ele só gruda depois que a parte
// de baixo (com os botões) já apareceu — assim nada fica escondido antes da hora.
export default function CardProjeto({ id, index = 0, imagem, nome, tecnologias, descricao, link, git }) {
    const ref = useRef(null);

    useEffect(() => {
        const card = ref.current;
        if (!card) return;

        function calcularTopo() {
            const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 64;
            const topoPadrao = header + 24 + index * 16;
            const espacoLivre = window.innerHeight - card.offsetHeight - 16;
            card.style.setProperty('--stick-top', `${Math.min(topoPadrao, espacoLivre)}px`);
        }

        calcularTopo();
        const observer = new ResizeObserver(calcularTopo);
        observer.observe(card);
        window.addEventListener('resize', calcularTopo);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', calcularTopo);
        };
    }, [index]);

    return (
        <article ref={ref} className={style.card}>
            <div className={style.card_media}>
                <img
                    className={style.card_imagem}
                    src={imagem}
                    alt={`Tela do projeto ${nome}`}
                    loading="lazy"
                />
            </div>

            <div className={style.card_body}>
                <span className={style.card_num}>/{String(index + 1).padStart(2, '0')}</span>
                <h3 className={style.card_title}>{nome}</h3>
                <p className={style.card_desc}>{descricao}</p>

                <ul className={style.card_tecnologias} aria-label="Tecnologias aplicadas">
                    {/* Se o projeto não tiver tecnologias cadastradas, não renderiza itens na lista. */}
                    {(tecnologias ?? []).map((tec, i) => (
                        <li key={`${id}-${tec}-${i}`} className={style.card_tec}>{tec}</li>
                    ))}
                </ul>

                <div className={style.card_actions}>
                    <a className="btn btn-light" href={link} target="_blank" rel="noopener noreferrer">
                        Demo ↗
                    </a>
                    <a className="btn btn-ghost" href={git} target="_blank" rel="noopener noreferrer">
                        GitHub ↗
                    </a>
                </div>
            </div>
        </article>
    );
}
