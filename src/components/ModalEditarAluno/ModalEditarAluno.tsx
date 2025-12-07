import { useState, useEffect } from "react";
import "./modal.css";

interface Aluno {
  _id: string;
  nome: string;
  idade: number;
  curso: string;
  notas: number[];
}

interface ModalProps {
  aluno: Aluno | null;
  onClose: () => void;
  onSalvar: (alunoAtualizado: Aluno) => void;
}

const ModalEditarAluno = ({ aluno, onClose, onSalvar }: ModalProps) => {
  const [form, setForm] = useState<Aluno>({
    _id: "",
    nome: "",
    idade: 0,
    curso: "",
    notas: [],
  });

  useEffect(() => {
    if (aluno) setForm(aluno);
  }, [aluno]);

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

  if (!aluno) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h2>Editar Aluno</h2>

        <div className="campo-linha">
          <label>Nome:</label>
          <input
            name="nome"
            className="campo"
            value={form.nome}
            onChange={handleChange}
          />
        </div>

        <div className="campo-linha">
          <label>Curso:</label>
          <input
            name="curso"
            className="campo"
            value={form.curso}
            onChange={handleChange}
          />
        </div>

        <div className="campo-linha">
          <label>Idade:</label>
          <input
            name="idade"
            type="number"
            className="campo"
            value={form.idade}
            onChange={handleChange}
          />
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
          <button className="btn-cancel" onClick={onClose}>
            Cancelar
          </button>
          <button className="btn-save" onClick={salvar}>
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalEditarAluno;
