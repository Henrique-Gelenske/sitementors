// Único lugar que lê e grava dados. Depois, troca-se pelo Supabase aqui.
const ler = chave => JSON.parse(localStorage.getItem(chave) || '[]');
const gravar = (chave, valor) => localStorage.setItem(chave, JSON.stringify(valor));
const Dados = {
  posts: tipo => ler(tipo + '_v2'),
  publicar: (tipo, p) => gravar(tipo + '_v2', [...ler(tipo + '_v2'), { ...p, id: Date.now() }]),
  excluirPost: (tipo, id) => gravar(tipo + '_v2', ler(tipo + '_v2').filter(p => p.id !== id)),
  mentores: () => ler('usuarios').filter(u => u.perfil === 'mentor'),
  sessoes: () => ler('sessoes'),
  criar: s => gravar('sessoes', [...ler('sessoes'), { ...s, id: Date.now(), status: 'Pendente' }]),
  mudar: (id, status) => gravar('sessoes', ler('sessoes').map(s => s.id === id ? { ...s, status } : s))
};
