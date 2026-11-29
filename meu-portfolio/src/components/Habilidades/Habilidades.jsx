import styles from "./Habilidades.module.css";
import { tecnologias } from "../../lib/data";
import GrupoTecnologias from "./GrupoTecnologias";


export default function Habilidades (){
    //Filtros para renderização das tecnologias principais e ferramentas.
    const principal = tecnologias.filter((t) => t.categoria  === "principal");
    const ferramentas = tecnologias.filter((t) => t.categoria === "ferramentas");


    return(
        <section className={styles.habilidades}>
            <h2 className={styles.habilidades_title}>Habilidades</h2>
            <p className={styles.habilidades_desc}>Tecnologias que utilizo no desenvolvimento de aplicações web modernas e responsivas:</p>

            <GrupoTecnologias itens={principal}/>
    

            <h2 className={styles.habilidades_title}>Ferramentas e Tecnologias complementares</h2>

            <GrupoTecnologias itens={ferramentas}/>

        </section>
    )
};