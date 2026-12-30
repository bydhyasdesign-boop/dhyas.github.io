/* DHYAS — V23 | Botões de acesso da página inicial.
   Altere label e href das ações abaixo. Para os banners animados,
   label: null respeita o texto de banner-config.js e os dados do Studio.
   Não altera os botões de interação, datas ou emissão de cupons Miauversário. */
(() => {
  'use strict';
  const links = {
    'epub-demo': {label:'Experimentar a leitura ', href:'diagramacao.html'},
    'epub-contact': {label:'Fale com a humana!! ', href:'https://wa.me/5562982146871?text=Oi%21%20Tenho%20uma%20d%C3%BAvida%20sobre%20a%20diagrama%C3%A7%C3%A3o%20em%20EPUB.'},
    'pre-price': {label:null, href:'capas.html'}, // preserva o preço dinâmico
    'pre-models': {label:'Conhecer modelos disponíveis', href:'capas.html'},
    'covers-portfolio': {label:'Conhecer as capas ♡', href:'portfolio.html?aba=Capas'},
    'social-packs': {label:'Olhar pacotes ↗', href:'banners.html'},
    'reader-demo': {label:'Experimentar leitura 🐾', href:'diagramacao.html'},
    'reader-text': {label:'Experimente com seu texto', href:'diagramacao.html#atelier'},
    'reader-quote': {label:'Montar orçamento', href:'orcamento.html'},
    'catalog-dialog': {label:'Ver catálogo de capas', href:'capas.html'}
  };
  const hero = {
    reader: {label:null, href:'diagramacao.html'},
    covers: {label:null, href:'capas.html'},
    packs: {label:null, href:'banners.html'},
    quote: {label:null, href:'orcamento.html'}
  };
  function updateText(el, label) {
    if (label == null) return;
    const node = [...el.childNodes].find(n => n.nodeType === 3 && n.nodeValue.trim());
    if (node) node.nodeValue = label;
    else el.prepend(document.createTextNode(label));
  }
  function mount() {
    document.querySelectorAll('[data-dh-home-button]').forEach(el => {
      const item = links[el.dataset.dhHomeButton];
      if (!item) return;
      el.setAttribute('href', item.href);
      updateText(el, item.label);
    });
  }
  window.DhyasHomeButtons = {
    heroHref(target, fallback) { return hero[target]?.href || fallback; },
    heroLabel(target, fallback) { return hero[target]?.label ?? fallback; }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();
