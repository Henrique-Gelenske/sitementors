// Redireciona quem não fez login e mostra o nome no painel
(() => {
  const s = JSON.parse(sessionStorage.getItem('sessao') || 'null');
  const raiz = document.currentScript.src.replace('sessao.js', '');
  const pasta = decodeURIComponent(location.pathname);
  const exigido = /painel_mentor|PAINEL DO MENTOR/.test(pasta) ? 'mentor'
    : /painel_aluno|agendar|calendario|avaliar|progresso|materiais|avisos/.test(pasta) ? 'aluno' : null;
  if (!s || (exigido && s.perfil !== exigido)) return location.replace(raiz + 'login.html');
  document.addEventListener('DOMContentLoaded', () => {
    const h = document.querySelector('main h1');
    if (h && /painel_/.test(pasta)) h.textContent = 'Olá, ' + s.nome;
  });
})();
