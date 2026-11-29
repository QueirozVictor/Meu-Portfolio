import { useEffect, useState } from 'react';
import supabase from '../../service/supabase';
import Card from '../CardProjeto/CardProjeto';
import style from './Projetos.module.css';


export default function Projetos() {

    const [dados, setDados] = useState([]);

    useEffect(() => {
        async function BuscarProjeto() {
            const {data, error} = await supabase
            .from('Projetos')
            .select('*')
            .order('id', {ascending: true});
            

            if(error) {
                window.alert("Falha ao caregar Projetos");
                return;
            }

            setDados(data);
        }

        BuscarProjeto();
    }, []);
    

    return(
        <section  className={style.projetos}>
            <div className={style.projetos_container}>
                <h2 className={style.projetos_title}>Meus Projetos</h2>
                <p className={style.projetos_desc}>Confira alguns dos meus projetos desenvolvidos durante meus estudos</p>
                <div className={style.projetos_cards} >
                    {dados.map(p => (
                        <Card
                            key={p.id}
                            nome={p.nome}
                            tecnologias={p.tecnologias}
                            imagem={p.imagem}
                            descricao={p.descricao}
                            link={p.link}
                            git={p.github}
                
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}