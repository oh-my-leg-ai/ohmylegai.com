// 스토어 주소는 여기 한 곳에만 적는다. 비어 있으면 '출시 준비 중', 적으면 바로 링크가 된다.
const URLS = { cinedim: { mac: '', win: '' } };
const NAME = { ko: { mac: '맥 앱 스토어', win: '마이크로소프트 스토어', soon: '출시 준비 중', get: '받기' }, en: { mac: 'Mac App Store', win: 'Microsoft Store', soon: 'Coming soon', get: 'Get the app' } };
export function stores(lang) {
  document.querySelectorAll('.stores').forEach(box => {
    box.innerHTML = '';
    for (const k of ['mac', 'win']) {
      const url = URLS[box.dataset.app][k], e = document.createElement(url ? 'a' : 'span'), b = document.createElement('b'), i = document.createElement('small');
      e.className = 'store'; b.textContent = NAME[lang][k]; i.textContent = NAME[lang][url ? 'get' : 'soon']; e.append(b, i);
      if (url) { e.href = url; e.target = '_blank'; e.rel = 'noopener'; } box.append(e);
    }
  });
}
