import { useEffect, useState } from 'react';
import style from './SobreMim.module.css';
import Perfil from '../../assets/imagens/perfil.webp';
import { buscarCurriculo } from '../../service/curriculo';

export default function SobreMim() {
    // undefined = carregando · null = sem currículo publicado · objeto = pronto para baixar
    const [curriculo, setCurriculo] = useState(undefined);

    useEffect(() => {
        let ativo = true;
        buscarCurriculo()
            .then((dados) => ativo && setCurriculo(dados))
            .catch(() => ativo && setCurriculo(null));
        return () => {
            ativo = false;
        };
    }, []);

    return (
        <section id="topo" className={`container ${style.hero}`}>
            <div className={style.hero_text}>
                <span className={`${style.hero_badge} ${style.fade}`}>
                    <span className={style.hero_dot} aria-hidden="true" />
                    &lt;/&gt; Front-End · aberto a vagas
                </span>

                <h1 className={`${style.hero_title} ${style.fade} ${style.d1}`}>
                    Olá! Sou <span className="grad">Victor Queiroz</span>.
                </h1>

                <p className={`${style.hero_desc} ${style.fade} ${style.d2}`}>
                    Crio aplicações web modernas e responsivas com <span className={style.tag}>React</span>,{' '}
                    <span className={style.tag}>Next.js</span> e <span className={style.tag}>TypeScript</span> — e
                    agora estudo <span className={style.tag}>Python</span> rumo ao fullstack.
                </p>

                <div className={`${style.hero_actions} ${style.fade} ${style.d3}`}>
                    <a href="#projetos" className="btn btn-primary">Conheça meus projetos →</a>
                    {curriculo ? (
                        <a
                            href={curriculo.url}
                            className="btn btn-ghost"
                            title={`Baixar currículo (versão ${curriculo.versao})`}
                        >
                            Currículo ↓
                        </a>
                    ) : (
                        <span className="btn btn-ghost" aria-disabled="true" style={{ opacity: 0.5, cursor: 'default' }}>
                            {curriculo === undefined ? 'Carregando…' : 'Currículo em breve'}
                        </span>
                    )}
                </div>
            </div>

            <div className={`${style.hero_photo} ${style.fade} ${style.d2}`}>
                <div className={style.hero_frame}>
                    <img
                        src={Perfil}
                        alt="Victor Queiroz sorrindo, de óculos e jaqueta, com uma montanha nevada ao fundo"
                        width={320}
                        height={320}
                    />
                    <span className={style.hero_chip}>3 projetos no ar</span>
                </div>
            </div>
        </section>
    );
}
