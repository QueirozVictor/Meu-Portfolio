import { faixa } from "../../lib/data";
import style from "./Faixa.module.css";

// Faixa de tecnologias rolando infinitamente (a lista é repetida para o loop não ter emenda).
export default function Faixa() {
    const lista = [...faixa, ...faixa];

    return (
        <div className={style.faixa}>
            <ul className={style.faixa_track} aria-label="Tecnologias que utilizo">
                {lista.map((tec, i) => (
                    <li
                        key={`${tec.nome}-${i}`}
                        className={tec.destaque ? style.destaque : undefined}
                        aria-hidden={i >= faixa.length ? "true" : undefined}
                    >
                        {tec.nome}
                    </li>
                ))}
            </ul>
        </div>
    );
}
