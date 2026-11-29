import { useState } from "react";
import styles from "./Formulario.module.css";
import useInput from "../../hooks/useInput";

export default function Formulario() {
  const input = useInput();
  const [enviando, setEnviando] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("");

    const formspreeUrl = import.meta.env.VITE_FORMSPREE_URL;

    if (!formspreeUrl) {
      setStatus("Formulário indisponível no momento. Tente novamente mais tarde.");
      return;
    }

    setEnviando(true);

    try {
      const response = await fetch(formspreeUrl, {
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

      if (!response.ok) {
        setStatus("Não foi possível enviar sua mensagem. Tente novamente.");
        return;
      }

      setStatus("Mensagem enviada com sucesso!");
      input.limpar();
    } catch {
      setStatus("Erro de conexão. Verifique sua internet e tente novamente.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <p className={styles.form_label}>
        Sua próxima ideia pode começar aqui. Vamos conversar?
      </p>

      <div className={styles.form_container}>
        <label className={styles.form_field} htmlFor="nome">
          Seu nome
          <input
            className={styles.form_input}
            id="nome"
            type="text"
            name="nome"
            autoComplete="name"
            value={input.form.nome}
            onChange={input.handleChange}
            required
          />
        </label>

        <label className={styles.form_field} htmlFor="email">
          Seu e-mail
          <input
            className={styles.form_input}
            id="email"
            type="email"
            name="email"
            autoComplete="email"
            value={input.form.email}
            onChange={input.handleChange}
            required
          />
        </label>

        <label className={styles.form_field} htmlFor="assunto">
          Assunto
          <input
            className={styles.form_input}
            id="assunto"
            type="text"
            name="assunto"
            value={input.form.assunto}
            onChange={input.handleChange}
            required
          />
        </label>

        <label className={styles.form_field} htmlFor="mensagem">
          Sua mensagem
          <textarea
            className={styles.form_input}
            id="mensagem"
            name="mensagem"
            maxLength={500}
            value={input.form.mensagem}
            onChange={input.handleChange}
            required
          />
        </label>

        <p className={styles.form_input_length}>
          {input.form.mensagem.length}/500 caracteres
        </p>

        <button
          className={styles.form_btn}
          type="submit"
          disabled={enviando}
        >
          {enviando ? "Enviando..." : "Enviar mensagem"}
        </button>

        {status && (
          <p role="status" className={styles.form_status}>
            {status}
          </p>
        )}
      </div>
    </form>
  );
}