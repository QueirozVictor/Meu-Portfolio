import { useState } from "react";

export default function useInput(){
    const [form, setForm] = useState({
            nome:"",
            email:"",
            assunto:"",
            mensagem:""
        });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name] : e.target.value,
        });
    };

    const limpar = () => {
        setForm({
            nome:"",
            email:"",
            assunto:"",
            mensagem:""
        })
    }

    return {
        form,
        handleChange,
        limpar
    }
}