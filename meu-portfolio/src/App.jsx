import './styles/global.css';
import './styles/variaveis.css';

import Header from "./components/Header/Header"
import SobreMim from './components/SobreMim/SobreMim';
import Projetos from './components/Projetos/Projetos';
import Habilidades from './components/Habilidades/Habilidades';
import Contato from './components/Contato/Contato';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
    <Header/>
    
    <main>
      <section id='sobre'>
        <SobreMim/>
      </section>
      <section id='projetos'>
        <Projetos/>
      </section>

      <section id='habilidades'>
        <Habilidades/>
      </section>

      <section id='contato'>
        <Contato/>
      </section>

      <section id='footer'>
        <Footer/>
      </section>
      
    </main>
    </>
  )
}

export default App
