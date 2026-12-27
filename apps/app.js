const $$ = s => [...document.querySelectorAll(s)], btn = document.querySelector('#lang'), KO = { title: document.title };
const EN = { title: 'Apps - Oh My Leg AI', skip: 'Skip to content', n1: 'What we do', n2: 'How we build', n3: 'Contact', n4: 'Apps', h: 'Apps by Oh My Leg AI', p: 'We build agentic workflows for companies. These are the apps we make.',
  cd: 'Watch a movie full screen and your other monitors go dark.', st: 'Coming soon', go: 'See CineDim' };
$$('[data-i]').forEach(e => KO[e.dataset.i] ??= e.innerHTML);
const q = new URLSearchParams(location.search).get('lang');
let lang = q === 'en' || q === 'ko' ? q : (navigator.language || 'ko').startsWith('ko') ? 'ko' : 'en';
function apply() {
  const S = lang === 'en' ? EN : KO; document.documentElement.lang = lang; document.title = S.title; $$('[data-i]').forEach(e => { e.innerHTML = S[e.dataset.i]; });
  $$('a[href^="/"]').forEach(a => { const u = new URL(a.getAttribute('href'), location.origin); if (q || lang === 'en') u.searchParams.set('lang', lang); else u.searchParams.delete('lang'); a.setAttribute('href', u.pathname + u.search + u.hash); });
  btn.textContent = lang === 'ko' ? 'English' : '한국어'; btn.lang = lang === 'ko' ? 'en' : 'ko';
}
btn.onclick = () => { lang = lang === 'ko' ? 'en' : 'ko'; history.replaceState(null, '', '?lang=' + lang + location.hash); apply(); };
apply();
