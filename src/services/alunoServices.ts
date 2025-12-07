import { API_URL } from "../../server/api";

export const getAlunos = async () => {
  try {
    const res = await fetch(`${API_URL}/alunos`);
    if (!res.ok) {
      console.error('getAlunos: response not ok', res.status, res.statusText);
      return [];
    }
    return res.json();
  } catch (err) {
    console.error('getAlunos error', err);
    return [];
  }
};

export const getAlunoById = async (id: string) => {
  const res = await fetch(`${API_URL}/alunos/${id}`);
  if(!res.ok) {
    return null;
  }
  return res.json();
}

export const createAluno = async (aluno: any) => {
  const res = await fetch(`${API_URL}/alunos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', },
    body: JSON.stringify(aluno),
    });
    return res.json();
};

export const updateAluno = async (id: string, aluno: any) => {
  const res = await fetch(`${API_URL}/alunos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', },
    body: JSON.stringify(aluno),
    });
    return res.json();
};

export const deleteAluno = async (id: string) => {
  const res = await fetch(`${API_URL}/alunos/${id}`, {
    method: 'DELETE',
    });
    return res.json();
};