import './styles/variaveis.css';
import './styles/global.css';

import Header from "./components/Header/Header";
import Background from './components/Background/Background';
import SobreMim from './components/SobreMim/SobreMim';
import Faixa from './components/Faixa/Faixa';
import Habilidades from './components/Habilidades/Habilidades';
import Projetos from './components/Projetos/Projetos';
import Contato from './components/Contato/Contato';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Header />

      <main>
        <Background />
        <SobreMim />
        <Faixa />

        <div id="habilidades">
          <Habilidades />
        </div>

        <div id="projetos">
          <Projetos />
        </div>

        <div id="contato">
          <Contato />
        </div>

        <Footer />
      </main>
    </>
  );
}

export default App;
