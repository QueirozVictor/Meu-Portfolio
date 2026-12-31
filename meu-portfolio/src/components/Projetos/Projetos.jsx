import { useEffect, useState } from 'react';
import supabase from '../../service/supabase';
import Card from '../CardProjeto/CardProjeto';
import Reveal from '../Reveal/Reveal';
import style from './Projetos.module.css';

export default function Projetos() {
    const [dados, setDados] = useState([]);
    const [erro, setErro] = useState(false);

    useEffect(() => {
        async function buscarProjetos() {
            const { data, error } = await supabase
                .from('Projetos')
                .select('*')
                .order('id', { ascending: true });

            if (error) {
                setErro(true);
                return;
            }

            setDados(data);
        }

        buscarProjetos();
    }, []);

    return (
        <section className={`container ${style.projetos}`}>
            <Reveal className={style.projetos_head}>
                <span className="eyebrow">02 — Projetos</span>
                <h2 className="section-title">Coisas que construí</h2>
            </Reveal>

            {erro && (
                <p role="alert" className={style.projetos_erro}>
                    Não foi possível carregar os projetos agora. Tente novamente mais tarde.
                </p>
            )}

            <div className={style.projetos_cards}>
                {dados.map((p, index) => (
                    <Card
                        key={p.id}
                        id={p.id}
                        index={index}
                        nome={p.nome}
                        tecnologias={p.tecnologias}
                        imagem={p.imagem}
                        descricao={p.descricao}
                        link={p.link}
                        git={p.github}
                    />
                ))}
            </div>
        </section>
    );
}
