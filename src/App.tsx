import Header from './components/Header'
import Sobre from './components/sections/Sobre'
import Servicos from './components/sections/Servicos'
import Depoimentos from './components/sections/Depoimentos'
import Contato from './components/sections/Contato'
import Orcamento from './components/sections/Orcamento'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Sobre />
        <Orcamento />
        <Servicos />
        <Depoimentos />
        <Contato />
      </main>
    </>
  )
}

