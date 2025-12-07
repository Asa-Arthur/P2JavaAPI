import { useState } from "react";
import "./Navbar.css";

interface NavbarProps {
  onBuscar: (id: string) => void;
}

export default function Navbar({ onBuscar }: NavbarProps) {
  const [searchId, setSearchId] = useState("");

  function buscar() {
    const id = searchId.trim();

    if (id === "") {
      onBuscar(""); // resetar lista
      return;
    }

    onBuscar(id); // buscar aluno
  }

  function handleEnter(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") buscar();
  }

  return (
    <nav className="navbar">
      <div className="navbar-title">Sistema de Alunos</div>

      <div className="navbar-search">
        <input
          type="text"
          placeholder="Buscar por ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          onKeyDown={handleEnter}
        />
        <button onClick={buscar}>Buscar</button>
      </div>
    </nav>
  );
}
