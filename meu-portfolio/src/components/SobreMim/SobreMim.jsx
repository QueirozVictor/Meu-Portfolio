import style from './SobreMim.module.css';
import Perfil from '../../assets/imagens/perfil.webp';
import code from '../../assets/icons/code.png';
import linkedin from '../../assets/icons/linkedin.webp';
import github from '../../assets/icons/github.webp';

export default function SobreMim() {
    return(
        <section className={style.sobre}>
            <div className={style.sobre_card}>
                
                    <div className={style.sobre_card_top}>
                        
                        <div className={style.sobre_card_intro}>
                            <span className={style.sobre_span}><img src={code} alt="code" width={16}/>Desenvolvedor Front-End</span>
                            <h2 className={style.sobre_card_title}>
                                Ola! <br />Sou Victor Queiroz
                            </h2>

                            <p className={style.sobre_card_paragrafos}>
                                Atualmente, estou construindo minha trajetória como desenvolvedor Front-End, com foco na criação de aplicações web utilizando <span className={style.tags}>HTML</span>, <span className={style.tags}>CSS</span>, <span className={style.tags}>JavaScript</span>, <span className={style.tags}>TypeScript</span>, <span className={style.tags}>React</span> e <span className={style.tags}>Next.js</span>.
                            </p>
                            <div className={style.sobre_card_call}>
                                <a href="#projetos"><span className={style.sobre_btn}>Conheça meus Projetos ⟶</span></a>
    
                            </div>
                            
                        </div>

                        <div className={style.sobre_card_containerImg}>
                            <img
                            className={style.sobre_card_img} 
                            src={Perfil} 
                            alt="Imagem de Perfil" 
                            width={150}/>
                        </div>
                        
                    </div>
            </div>

            <div className={style.sobre_card_final}>
                <div className={style.maisSobre}>
                    <h4 className={style.sobre_card_subtitle}>Mais sobre mim</h4>
                    <div className={style.sobre_container_paragrafo}>
                        <p>
                            Tenho aplicado esses conhecimentos em projetos práticos, explorando componentização, organização de código, responsividade e boas práticas de desenvolvimento. Também venho ampliando meus estudos em Cloud e DevOps, além de explorar a área de análise de dados por meio do SQL.
                        </p>
                        <p>
                            Meu objetivo é conquistar minha primeira oportunidade profissional na área de desenvolvimento, contribuindo com projetos reais e evoluindo continuamente como profissional.
                        </p>
                    </div>
                </div>
                <div className={style.sobre_contato}>
                    <h4 className={style.sobre_card_subtitle}>Contato profissional</h4>

                    <div className={style.sobre_contato_icons}>
                        <div className={style.sobre_contato_icons_link}>
                            <img 
                            className={style.sobre_contato_icons_img}
                            src={linkedin} 
                            alt="linkedin" 
                            width={30}/>
                            <a 
                            href="https://www.linkedin.com/in/victor-queiroz-a80abb1b5/" 
                            target='blank' 
                            className={style.sobre_contato_link}
                            >
                                Linkedin
                            </a>
                        </div>
                        <div className={style.sobre_contato_icons_link}>
                            <img 
                            className={style.sobre_contato_icons_img}
                            src={github} 
                            alt="github" 
                            width={30}/>
                            <a href="https://github.com/QueirozVictor" target='blank' className={style.sobre_contato_link}>GitHub</a>
                        </div>
                    </div>

                </div>
            </div>
            
        </section>
    )
}