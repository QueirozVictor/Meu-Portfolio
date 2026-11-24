import HTML from "../../assets/icons/iconsHabilidades/html.webp";
import CSS from "../../assets/icons/iconsHabilidades/css.webp"
import JS from "../../assets/icons/iconsHabilidades/js.webp";
import TYPE from "../../assets/icons/iconsHabilidades/typescript.webp";
import REACT from "../../assets/icons/iconsHabilidades/react.webp";
import NEXT from "../../assets/icons/iconsHabilidades/next.webp";
import VERCEL from "../../assets/icons/iconsHabilidades/vercel.webp";
import GIT from "../../assets/icons/iconsHabilidades/git.webp";
import GITHUB from "../../assets/icons/iconsHabilidades/github-sign.webp";
import SUPABASE from "../../assets/icons/iconsHabilidades/supaBase.webp";
import SQL from "../../assets/icons/iconsHabilidades/sql.webp";
import VITE from "../../assets/icons/iconsHabilidades/vite.webp";

import styles from "./Habilidades.module.css";
export default function Habilidades (){
    return(
        <section className={styles.habilidades}>
            <h2 className={styles.habilidades_title}>Habilidades</h2>
            <p className={styles.habilidades_desc}>Técnologias que utilizo no desenvolvimento de aplicações web modernas e responsivas:</p>
            <ul className={styles.habilidades_cards}>
                <li>
                    <img 
                    className={styles.habilidades_cards_items}
                    src={HTML} 
                    alt="imagem do HTML 5"
                    width={100} />
                    <h3>HTML 5</h3>
                </li>

                <li>
                    <img 
                    className={styles.habilidades_cards_items}
                    src={CSS} 
                    alt="imagem do CSS 3"
                    width={100} />
                    <h3>CSS 3</h3>
                </li>

                <li>
                    <img 
                    className={styles.habilidades_cards_set}
                    src={JS} 
                    alt="Imagem do JavaScript" 
                    width={100}/>
                    <h3>JavaScript</h3>
                </li>

                <li>
                    <img 
                    className={styles.habilidades_cards_img}
                    src={TYPE} 
                    alt="Imagem do TypeScript"
                    width={100} />
                    <h3>TypeScript</h3>
                </li>

                <li>
                    <img 
                    className={styles.habilidades_cards_items}
                    src={NEXT} 
                    alt="Imagem do next.js"
                    width={100} />
                    <h3>NextJs</h3>
                </li>

                <li>
                    <img 
                    className={styles.habilidades_cards_img}
                    src={REACT} 
                    alt="imagem do React"
                    width={100} />
                    <h3>React</h3>
                </li>
            </ul>

            <h2 className={styles.habilidades_title}>Ferramentas  e  Técnologias complementares</h2>

            <ul className={styles.habilidades_cards}>
                <li>
                    <img 
                    className={styles.habilidades_cards_set}
                    src={VERCEL} 
                    alt="Imagem da Vercel" 
                    width={100}/>
                    <h3>Vercel</h3>
                </li>

                <li>
                    <img
                    className={styles.habilidades_cards_img}
                    src={GIT} 
                    alt="Imagem da Vercel" 
                    width={100}/>
                    <h3>Git</h3>
                </li>

                <li>
                    <img
                    className={styles.habilidades_cards_set}
                    src={GITHUB} 
                    alt="Imagem da Vercel" 
                    width={100}/>
                    <h3>GitHub</h3>
                </li>
                <li>
                    <img
                    className={styles.habilidades_cards_img}
                    src={SUPABASE} 
                    alt="Imagem da Vercel" 
                    width={100}/>
                    <h3>SupaBase</h3>
                </li>
                <li>
                    <img
                    className={styles.habilidades_cards_img}
                    src={SQL} 
                    alt="Imagem da Vercel" 
                    width={100}/>
                    <h3>SQL</h3>
                </li>
                <li>
                    <img
                    className={styles.habilidades_cards_img}
                    src={VITE} 
                    alt="Imagem da Vercel" 
                    width={100}/>
                    <h3>Vite</h3>
                </li>
            </ul>

        </section>
    )
};