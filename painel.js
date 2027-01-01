const eu = JSON.parse(sessionStorage.getItem('sessao'));
const $ = s => document.querySelector(s);
const el = (tag, texto, classe) => Object.assign(document.createElement(tag), { textContent: texto, className: classe || '' });

function botao(texto, id, status, classe) {
  const b = el('button', texto, classe);
  b.onclick = () => { Dados.mudar(id, status); listar(); };
  return b;
}

function listar() {
  const mentor = eu.perfil === 'mentor';
  const minhas = Dados.sessoes()
    .filter(s => (mentor ? s.mentor : s.aluno) === eu.email)
    .sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));
  if (mentor) agenda(minhas);
  const lista = mentor ? minhas.filter(s => s.status === 'Pendente') : minhas;
  $('#sessoes').replaceChildren(...lista.map(s => {
    const li = el('li', '', 'cartao');
    li.append(
      el('strong', s.data.split('-').reverse().join('/') + ' às ' + s.hora),
      el('span', s.status, 'status ' + s.status),
      el('p', (mentor ? s.nomeAluno : s.nomeMentor) + ': ' + s.assunto));
    if (mentor && s.status === 'Pendente')
      li.append(botao('Confirmar', s.id, 'Confirmada'), botao('Recusar', s.id, 'Recusada', 'secundario'));
    if (!mentor && s.status === 'Pendente')
      li.append(botao('Cancelar pedido', s.id, 'Cancelada', 'secundario'));
    return li;
  }));
  if (!lista.length) $('#sessoes').append(el('li', mentor ? 'Nenhum pedido para responder.' : 'Você ainda não pediu nenhuma sessão.'));
}

// Lateral do mentor: sessões confirmadas de hoje em diante
function agenda(minhas) {
  const hoje = new Date().toLocaleDateString('sv');
  const proximas = minhas.filter(s => s.status === 'Confirmada' && s.data >= hoje);
  $('#agenda').replaceChildren(...proximas.map(s => {
    const li = el('li', '');
    li.append(
      el('strong', s.data.split('-').reverse().join('/') + ' às ' + s.hora),
      el('p', s.nomeAluno + ': ' + s.assunto));
    return li;
  }));
  if (!proximas.length) $('#agenda').append(el('li', 'Nenhuma sessão agendada.'));
}

const form = $('#pedido');
if (form) {
  const mentores = Dados.mentores();
  form.mentor.append(...mentores.map(m => new Option(m.nome, m.email)));
  if (!mentores.length) $('#aviso').textContent = 'Ainda não há mentores cadastrados. Para testar, crie uma conta de mentor.';
  const agora = new Date();
  form.data.min = new Date(agora - agora.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  form.onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (new Date(d.data + 'T' + d.hora) < new Date()) return $('#aviso').textContent = 'Escolha um horário no futuro.';
    Dados.criar({ ...d, aluno: eu.email, nomeAluno: eu.nome, nomeMentor: form.mentor.selectedOptions[0].text });
    form.reset();
    $('#aviso').textContent = 'Pedido enviado! Aguarde a confirmação do mentor.';
    listar();
  };
}
listar();
