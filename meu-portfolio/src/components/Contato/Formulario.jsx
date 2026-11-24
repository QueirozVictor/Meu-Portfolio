import { useState } from "react";
import styles from "./Formulario.module.css";
import useInput from "../../hooks/useInput";

export default function Formulario (){
    
    const input = useInput();

    const [enviando, setEnviando] = useState(false);
    const [status, setStatus] = useState("");

    

    async function handleSubmit(e){
        e.preventDefault();
        setEnviando(true);
        setStatus("");


        try{
            const response = await fetch( import.meta.env.VITE_FORMSPREE_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    ...input.form,
                    _subject: `Contato pelo portfólio: ${input.form.assunto}`,
                }),
            });

            if (response.ok) {
                setStatus("Menssagem enviada com Sucesso!");

                input.limpar();
            } else {
                setStatus("Erro ao enviar. Tente novamente.");
            }
        } catch {
            setStatus("Erro de conexão. Tente novamente.");
        } finally{
            setEnviando(false);
        }
    }
    return(
        <form 
        className={styles.form}
        onSubmit={handleSubmit}>
            <label className={styles.form_label}>Sua próxima ideia pode começar aqui. Vamos conversar?</label>
            <div className={styles.form_container}>
                <input
                    className={styles.form_input}
                    type="text"
                    name="nome"
                    placeholder="Seu nome"
                    value={input.form.nome}
                    onChange={input.handleChange}
                    required
                />
                <input
                    className={styles.form_input}
                    type="email"
                    name="email"
                    placeholder="Seu e-mail"
                    value={input.form.email}
                    onChange={input.handleChange}
                    required
                />
                <input
                    className={styles.form_input}
                    type="text"
                    name="assunto"
                    placeholder="Assunto"
                    value={input.form.assunto}
                    onChange={input.handleChange}
                    required
                />
                <textarea
                    className={styles.form_input}
                    name="mensagem"
                    placeholder="Sua mensagem"
                    maxLength={500}
                    value={input.form.mensagem}
                    onChange={input.handleChange}
                    required
                />
                <p className={styles.form_input_length}>{input.form.mensagem.length}/500 caracteres</p>
                <button
                className={styles.form_btn}
                type="submit"
                disabled={enviando}>
                    {enviando ? "Enviando..." : "Enviar mensagem"}
                </button>
                {status && <p role="status" className={styles.form_status}>{status}</p>}
            </div>
    </form>
    )
};