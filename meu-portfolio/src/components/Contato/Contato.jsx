import { useEffect, useRef, useState } from "react";
import styles from "./Contato.module.css";
import Formulario from "./Formulario";
import Reveal from "../Reveal/Reveal";

export default function Contato() {
    const [aberto, setAberto] = useState(false);
    const botaoRef = useRef(null);
    const primeiraVez = useRef(true);

    // Ao fechar o formulário, devolve o foco ao botão Contato (acessibilidade).
    useEffect(() => {
        if (primeiraVez.current) {
            primeiraVez.current = false;
            return;
        }
        if (!aberto) botaoRef.current?.focus();
    }, [aberto]);

    return (
        <section className={`container ${styles.contato}`}>
            <Reveal className={styles.caixa}>
                <div
                    className={`${styles.painel} ${styles.intro} ${aberto ? styles.off : styles.on}`}
                    aria-hidden={aberto}
                    inert={aberto ? true : undefined}
                >
                    <span className="eyebrow">03 — Contato</span>
                    <h2 className="section-title">
                        Vamos construir <span className="grad">algo juntos?</span>
                    </h2>
                    <p className={styles.contato_desc}>
                        Vagas, projetos ou dúvidas — escolha o assunto e me mande uma mensagem.
                    </p>
                    <button
                        ref={botaoRef}
                        type="button"
                        className={`btn btn-primary ${styles.contato_btn}`}
                        onClick={() => setAberto(true)}
                        aria-expanded={aberto}
                        aria-controls="form-contato"
                    >
                        Contato →
                    </button>
                </div>

                <div
                    className={`${styles.painel} ${aberto ? styles.on : styles.off}`}
                    aria-hidden={!aberto}
                    inert={!aberto ? true : undefined}
                >
                    <Formulario aberto={aberto} onFechar={() => setAberto(false)} />
                </div>
            </Reveal>
        </section>
    );
}
