import { useState } from "react";
import "./modal.css";

interface ModalProps {
  onClose: () => void;
  onSalvar: (aluno: {
    nome: string;
    idade: number;
    curso: string;
    notas: number[];
  }) => void;
}

export default function ModalCriarAluno({ onClose, onSalvar }: ModalProps) {
  const [form, setForm] = useState({
    nome: "",
    idade: 0,
    curso: "",
    notas: [] as number[],
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "idade" ? Number(value) : value,
    }));
  }

  function salvar() {
    onSalvar(form);
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h2>Novo Aluno</h2>

        <div className="campo-linha">
          <label>Nome:</label>
          <input name="nome" className="campo" value={form.nome} onChange={handleChange} />
        </div>

        <div className="campo-linha">
          <label>Curso:</label>
          <input name="curso" className="campo" value={form.curso} onChange={handleChange} />
        </div>

        <div className="campo-linha">
          <label>Idade:</label>
          <input name="idade" type="number" className="campo" value={form.idade} onChange={handleChange} />
        </div>

        <div className="campo-linha">
          <label>Notas:</label>
          <input
            name="notas"
            className="campo"
            value={form.notas.join(", ")}
            onChange={(e) =>
              setForm({
                ...form,
                notas: e.target.value.split(",").map((n) => Number(n.trim())),
              })
            }
          />
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Cancelar</button>
          <button className="btn-save" onClick={salvar}>Adicionar</button>
        </div>
      </div>
    </div>
  );
}
