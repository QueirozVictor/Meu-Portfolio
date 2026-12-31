import { useEffect, useRef, useState } from "react";
import styles from "./Formulario.module.css";
import useInput from "../../hooks/useInput";

const ASSUNTOS = ["Criar minha própria página", "Contratar serviço", "Tirar dúvidas"];

export default function Formulario({ aberto, onFechar }) {
  const input = useInput();
  const [enviando, setEnviando] = useState(false);
  const [status, setStatus] = useState("");
  const assuntoRef = useRef(null);

  // Quando o formulário abre, leva o foco ao primeiro campo depois da transição.
  useEffect(() => {
    if (!aberto) return;
    const t = setTimeout(() => assuntoRef.current?.focus({ preventScroll: true }), 450);
    return () => clearTimeout(t);
  }, [aberto]);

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
    <form id="form-contato" className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.form_head}>
        <h2 className={styles.form_title}>
          Como posso <span className="grad">ajudar?</span>
        </h2>
        <button
          type="button"
          className={styles.form_fechar}
          onClick={onFechar}
          aria-label="Fechar formulário"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <label className={styles.form_field} htmlFor="assunto">
        Assunto
        <select
          ref={assuntoRef}
          className={styles.form_input}
          id="assunto"
          name="assunto"
          value={input.form.assunto}
          onChange={input.handleChange}
        >
          {ASSUNTOS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </label>

      <label className={styles.form_field} htmlFor="email">
        Seu e-mail (para eu responder)
        <input
          className={styles.form_input}
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          value={input.form.email}
          onChange={input.handleChange}
          required
        />
      </label>

      <label className={styles.form_field} htmlFor="mensagem">
        Mensagem
        <textarea
          className={styles.form_input}
          id="mensagem"
          name="mensagem"
          rows={4}
          maxLength={500}
          placeholder="Escreva sua mensagem"
          value={input.form.mensagem}
          onChange={input.handleChange}
          required
        />
      </label>

      <div className={styles.form_footer}>
        <span className={styles.form_count}>{input.form.mensagem.length}/500</span>
        <button className="btn btn-primary" type="submit" disabled={enviando}>
          {enviando ? "Enviando..." : "Enviar"}
        </button>
      </div>

      {status && (
        <p role="status" className={styles.form_status}>
          {status}
        </p>
      )}
    </form>
  );
}
