import style from './CardProjeto.module.css';


export default function CardProjeto ({id, imagem, nome, tecnologias, descricao, link, git}){
    return(
        <div data-theme= "dark" key={id} className={style.card}>
                <img 
                className={style.card_imagem}
                src={imagem} 
                alt="Imagem do projeto" 
                width={200}/>
                <div className={style.card_call}>
                    <h3 className={style.card_call_title}>{nome}</h3>

                    <p className={style.card_call_desc}>{descricao}</p>

                    <h3 className={style.card_sub_title}>Tecnologias aplicadas:</h3>
                    <ul className={style.card_tecnologias}>
                        
                        {(tecnologias ?? []).map((tec, index) => (
                            <li key={`${id}-${tec}-${index}`}
                            className={style.card_tecnologias_list}>
                                {tec}
                            </li>
                        ))}
                    </ul>
                    
                     <div className={style.card_btn_container}>
                         <a 
                            className={style.card_btn}
                            href={link} 
                            target="_blank" rel='noopener noreferrer'>Demo ⟶</a>

                            <a 
                            className={style.card_btn}
                            href={git} 
                            target="_blank" rel='noopener noreferrer'>GitHub ⟶</a>
                     </div>
                </div>
               
        </div>
    )
}