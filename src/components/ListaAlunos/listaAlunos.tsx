import { useEffect, useState } from "react";
import { getAlunos, deleteAluno, getAlunoById, createAluno, updateAluno } from "../../services/alunoServices.ts";
import ModalEditarAluno from "../ModalEditarAluno/ModalEditarAluno";
import ModalCriarAluno from "../ModalCriarAluno/ModalCriarAluno.tsx";
import "./lista.css";

interface Aluno {
  _id: string;
  nome: string;
  idade: number;
  curso: string;
  notas: number[];
}

export default function ListaAlunos({ filtroId }: { filtroId: string }) {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [notFound, setNotFound] = useState(false);

  const [showModalCriar, setShowModalCriar] = useState(false);
  const [alunoEditando, setAlunoEditando] = useState<Aluno | null>(null);

  useEffect(() => {
    carregar();
  }, [filtroId]);

  async function carregar() {
    setNotFound(false);

    if (filtroId && filtroId.trim() !== "") {
      const aluno = await getAlunoById(filtroId);

      if (!aluno) {
        setAlunos([]);
        setNotFound(true);
        return;
      }

      setAlunos([aluno]);
      return;
    }

    const data = await getAlunos();
    setAlunos(data as Aluno[]);
  }

  async function remover(id: string) {
    await deleteAluno(id);
    carregar();
  }

  async function salvarEdicao(alunoAtualizado: Aluno) {
    await updateAluno(alunoAtualizado._id, alunoAtualizado);
    setAlunoEditando(null); // fecha modal
    carregar(); // recarrega lista
  }

  async function salvarNovoAluno(aluno: Omit<Aluno, "_id">) {
    await createAluno(aluno);
    setShowModalCriar(false);
    carregar();
  }

  return (
    <div className="tabela-container">
      <h1>Alunos</h1>

      {notFound && (
        <p className="notFound">Nenhum aluno encontrado com o ID fornecido.</p>
      )}

      <table className="tabela">
        <thead>
          <tr>
            <th>Id</th>
            <th>Nome</th>
            <th>Curso</th>
            <th>Idade</th>
            <th>Notas</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {alunos.map((a) => (
            <tr key={a._id}>
              <td>{a._id}</td>
              <td>{a.nome}</td>
              <td>{a.curso}</td>
              <td>{a.idade}</td>
              <td>{a.notas?.join(", ") || "-"}</td>
              <td>
                <button className="btn-editar" onClick={() => setAlunoEditando(a)}>Editar</button>
                <button className="btn-delete" onClick={() => remover(a._id)}>
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Botão alinhado à direita */}
      <div className="novo-aluno-btn-area">
        <button className="btn-novo" onClick={() => setShowModalCriar(true)}>
          Novo Aluno
        </button>
      </div>

      {alunoEditando && (
        <ModalEditarAluno
          aluno={alunoEditando}
          onClose={() => setAlunoEditando(null)}
          onSalvar={salvarEdicao}
        />
      )}

      {showModalCriar && (
        <ModalCriarAluno
          onSalvar={salvarNovoAluno}
          onClose={() => setShowModalCriar(false)}
        />
      )}
    </div>
  );
}
