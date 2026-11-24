import style from './CardProjeto.module.css';


export default function CardProjeto ({id, imagem, nome, descricao, link}){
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
                     <a 
                    className="btn"
                    href={link} 
                    target="blank">Demo ⟶</a>
                </div>
               
        </div>
    )
}