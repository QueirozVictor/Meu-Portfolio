import styles from './Habilidades.module.css';

export default function GrupoTecnologias ({itens, competencias}) {

    return(
        <ul className={styles.habilidades_cards}>
            {itens.map((tec) => (
                <li key={tec.id} className={styles.habilidades_cards_list}>
                    <img 
                        className={styles.habilidades_cards_items}
                        src={tec.imagem} 
                        alt={tec.nome} 
                        width={100}
                        />
                    <div className={styles.habilidades_info}>
                        <h3 className={styles.habilidades_info_title}>{tec.nome}</h3>
                        <ul className={styles.habilidades_competencias}>
                            {(tec.competencias ?? []).map((item, index) => (
                                <li key={`${tec.id}-${item}-${index}`} className={styles.habilidades_competencias_list}>{item}</li>
                            ))}
                                
                        </ul>
                    </div>
                </li>
            ))}
        </ul>
    )
}