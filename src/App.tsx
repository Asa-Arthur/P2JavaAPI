import { useState } from "react";
import ListaAlunos from './components/ListaAlunos/listaAlunos.tsx'
import Navbar from './components/Navbar/Navbar.tsx'
import './App.css'

function App() {

  const [filtroId, setFiltroId] = useState("");

  return (
    <>
      <div className="main-content">
        <Navbar onBuscar={setFiltroId} />
        <ListaAlunos filtroId={filtroId} />
      </div>
    </>
  )
}

export default App
