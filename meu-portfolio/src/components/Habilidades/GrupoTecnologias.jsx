import styles from './Habilidades.module.css';

export default function GrupoTecnologias ({itens}) {

    return(
        <ul className={styles.habilidades_cards}>
            {itens.map((tec) => (
                <li key={tec.id}>
                    <img 
                        className={styles.habilidades_cards_items}
                        src={tec.imagem} 
                        alt={tec.nome} 
                        width={100}
                        />
                    <h3>{tec.nome}</h3>
                </li>
            ))}
        </ul>
    )
}