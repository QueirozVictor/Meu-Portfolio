import style from './CardProjeto.module.css';

// Cada card "gruda" no topo ao rolar e o próximo desliza por cima (efeito de pilha).
export default function CardProjeto({ id, index = 0, imagem, nome, tecnologias, descricao, link, git }) {
    return (
        <article
            className={style.card}
            style={{ '--i': index }}
        >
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
