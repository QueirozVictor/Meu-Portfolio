import { useEffect, useMemo, useState } from 'react';
import supabase from '../../service/supabase';
import Card from '../CardProjeto/CardProjeto';
import Reveal from '../Reveal/Reveal';
import style from './Projetos.module.css';

// Cache em memória: guarda a requisição ao Supabase para que a API seja chamada
// uma única vez por carregamento da página, mesmo que o componente monte de novo.
let cacheProjetos = null;

function buscarProjetos() {
    if (!cacheProjetos) {
        cacheProjetos = supabase
            .from('Projetos')
            .select('*')
            .order('id', { ascending: true })
            .then(({ data, error }) => {
                if (error) throw error;
                return data ?? [];
            })
            .catch((error) => {
                cacheProjetos = null; // permite tentar de novo numa próxima montagem
                throw error;
            });
    }
    return cacheProjetos;
}

export default function Projetos() {
    const [dados, setDados] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(false);

    useEffect(() => {
        let ativo = true; // evita atualizar o estado se o componente desmontar antes da resposta

        buscarProjetos()
            .then((data) => {
                if (ativo) setDados(data);
            })
            .catch(() => {
                if (ativo) setErro(true);
            })
            .finally(() => {
                if (ativo) setCarregando(false);
            });

        return () => {
            ativo = false;
        };
    }, []);

    // A lista de cards só é recriada quando os projetos mudam,
    // não a cada nova renderização do componente.
    const cards = useMemo(
        () =>
            dados.map((p, index) => (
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
            )),
        [dados]
    );

    return (
        <section className={`container ${style.projetos}`} aria-busy={carregando}>
            <Reveal className={style.projetos_head}>
                <span className="eyebrow">02 — Projetos</span>
                <h2 className="section-title">Coisas que construí</h2>
            </Reveal>

            {carregando && (
                <div className={style.loading} role="status">
                    <span className={style.spinner} aria-hidden="true" />
                    <span className={style.loading_text}>Carregando projetos…</span>
                </div>
            )}

            {erro && (
                <p role="alert" className={style.projetos_erro}>
                    Não foi possível carregar os projetos agora. Tente novamente mais tarde.
                </p>
            )}

            {!carregando && !erro && <div className={style.projetos_cards}>{cards}</div>}
        </section>
    );
}
