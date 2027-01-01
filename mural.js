const eu = JSON.parse(sessionStorage.getItem('sessao'));
const tipo = new URLSearchParams(location.search).get('tipo') === 'avisos' ? 'avisos' : 'materiais';
const mentor = eu.perfil === 'mentor';
const form = document.getElementById('publicar');
const lista = document.getElementById('lista');
const el = (tag, texto) => Object.assign(document.createElement(tag), { textContent: texto });

document.title = document.querySelector('h1').textContent = tipo === 'avisos' ? 'Avisos' : 'Materiais';
document.getElementById('voltar').href = 'painel_' + eu.perfil + '.html';
form.hidden = !mentor;
document.getElementById('campoLink').hidden = tipo === 'avisos';
document.getElementById('campoTexto').hidden = tipo === 'materiais';
form.link.required = tipo === 'materiais';
form.texto.required = tipo === 'avisos';

function listar() {
  const itens = Dados.posts(tipo).filter(p => !mentor || p.autor === eu.email).reverse();
  lista.replaceChildren(...itens.map(p => {
    const li = el('li', '');
    li.className = 'cartao';
    li.append(el('strong', p.titulo), el('p', p.nome + ' • ' + new Date(p.id).toLocaleDateString('pt-BR')));
    if (p.texto) li.append(el('p', p.texto));
    if (/^https?:/i.test(p.link)) {
      const a = el('a', 'Abrir material');
      Object.assign(a, { href: p.link, target: '_blank', rel: 'noopener' });
      li.append(a);
    }
    if (mentor) {
      const b = el('button', 'Excluir');
      b.className = 'secundario';
      b.onclick = () => { Dados.excluirPost(tipo, p.id); listar(); };
      li.append(el('p', ''), b);
    }
    return li;
  }));
  if (!itens.length) lista.append(el('li', 'Nada publicado ainda.'));
}

form.onsubmit = e => {
  e.preventDefault();
  Dados.publicar(tipo, { ...Object.fromEntries(new FormData(form)), autor: eu.email, nome: eu.nome });
  form.reset();
  listar();
};
listar();
