import { useState } from "react";

const INICIAL = {
    email: "",
    assunto: "Criar minha própria página",
    mensagem: "",
};

export default function useInput() {
    const [form, setForm] = useState(INICIAL);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const limpar = () => setForm(INICIAL);

    return {
        form,
        handleChange,
        limpar,
    };
}
