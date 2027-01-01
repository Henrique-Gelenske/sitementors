// Protótipo: contas guardadas só neste navegador
const $ = id => document.getElementById(id);
let cadastro = false;
sessionStorage.removeItem('sessao'); // abrir o login encerra a sessão

function modo() {
  cadastro = location.hash === '#cadastro';
  $('campoNome').hidden = !cadastro;
  $('nome').required = cadastro;
  $('titulo').textContent = cadastro ? 'Criar conta' : 'Entrar';
  $('enviar').textContent = cadastro ? 'Criar conta' : 'Entrar';
  $('alternar').textContent = cadastro ? 'Já tenho conta' : 'Criar uma conta';
  $('alternar').href = cadastro ? '#entrar' : '#cadastro';
  $('erro').textContent = '';
}
window.addEventListener('hashchange', modo);
modo();

async function resumo(texto) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
}

$('loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  const email = $('email').value.trim().toLowerCase();
  const perfil = $('perfil').value;
  const senha = await resumo($('senha').value);
  const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
  let u = usuarios.find(x => x.email === email && x.perfil === perfil);

  if (cadastro) {
    if (u) return $('erro').textContent = 'Já existe uma conta com esse e-mail. Clique em "Já tenho conta".';
    u = { nome: $('nome').value.trim(), email, perfil, senha };
    usuarios.push(u);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
  } else if (!u || u.senha !== senha) {
    return $('erro').textContent = 'E-mail, senha ou perfil incorretos. Confira ou crie uma conta.';
  }
  sessionStorage.setItem('sessao', JSON.stringify({ nome: u.nome, email: u.email, perfil }));
  location.href = 'painel_' + perfil + '.html';
});
