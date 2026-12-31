import styles from "./Habilidades.module.css";
import { etapas } from "../../lib/data";
import Reveal from "../Reveal/Reveal";

export default function Habilidades() {
    return (
        <section className={`container ${styles.habilidades}`}>
            <Reveal className={styles.habilidades_head}>
                <div className={styles.habilidades_titles}>
                    <span className="eyebrow">01 — Habilidades</span>
                    <h2 className="section-title">Minha trilha de evolução</h2>
                </div>
                <p className={styles.habilidades_desc}>
                    Da base ao deploy — e agora rumo ao back-end, com o objetivo de ser fullstack.
                </p>
            </Reveal>

            <ol className={styles.trilha}>
                {etapas.map((etapa, index) => (
                    <Reveal
                        as="li"
                        key={etapa.id}
                        delay={index * 90}
                        className={`${styles.etapa} ${etapa.atual ? styles.atual : ""}`}
                        aria-current={etapa.atual ? "step" : undefined}
                    >
                        <div className={styles.etapa_head}>
                            <span className={styles.etapa_num}>{String(index + 1).padStart(2, "0")}</span>
                            <h3 className={styles.etapa_fase}>{etapa.fase}</h3>
                            <span className={styles.etapa_linha} aria-hidden="true" />
                        </div>

                        <ul className={styles.etapa_itens}>
                            {etapa.itens.map((item) => (
                                <li key={item.nome} className={styles.item}>
                                    <span className={styles.item_nome}>{item.nome}</span>
                                    <span className={styles.item_desc}>{item.desc}</span>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                ))}
            </ol>
        </section>
    );
}
