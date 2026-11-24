import { useRef } from "react";
import styles from "./Contato.module.css";
import Formulario from "./Formulario";

export default function Contato (){

    return(
        
        <section className={styles.contato}>
            <h2 className={styles.contato_title}>Contato</h2>
            
            <Formulario/>
        </section>
    )
};