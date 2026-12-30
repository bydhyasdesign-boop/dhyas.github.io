/* DHYAS — V24 | Edite somente as listas abaixo para atualizar o menu.
   Os HTMLs conservam a navegação anterior como fallback se este JS não carregar.
   URLs locais: funcionam no GitHub Pages e na pasta de teste, sem Supabase. */
(() => {
  'use strict';
  const menu = {
    home: ['Página inicial', 'index.html'],
    portfolio: { title: ['Portfólio', 'portfolio.html'], items: [
      ['Capas', 'portfolio.html?aba=Capas'],
      ['Diagramação', 'portfolio.html?aba=Diagramação'],
      ['Banners', 'portfolio.html?aba=Banners'],
      ['Conteúdo A+ Amazon · em breve', null]
    ] },
    budget: { title: ['Orçamento', 'orcamentos.html'], items: [
      ['Capas', 'orcamentos.html#capas'],
      ['Diagramação de e-book', 'orcamento.html'],
      { title: ['Social media', null], children: [
        ['Pacotes de divulgação', 'banners.html'],
        ['Crie seu pacote de divulgação personalizado', 'banners.html#pacote-personalizado']
      ] },
      { title: ['Conteúdo A+ Amazon', 'conteudo-aplus.html'], children: [
        ['Monte seu próprio pacote', 'editor-aplus.html']
      ] }
    ] },
    ready: ['Capas pré-prontas', 'capas.html']
  };

  const css = `
    /* A hierarquia se dá por peso, proximidade, recuo e linha vertical.
       O intervalo de texto é 15/10/6px no desktop, sem linhas horizontais. */
    #mainNav #dh-budget.dh-nav-v24{width:min(304px,calc(100vw - 32px));box-sizing:border-box;padding:14px 16px;gap:7px;max-height:min(72vh,520px);overflow-y:auto}
    #mainNav #dh-budget.dh-nav-v24>a,
    #mainNav #dh-budget.dh-nav-v24 .dh-nav-group-title{font-size:13px;font-weight:600;opacity:1;padding:4px 4px;line-height:1.4;color:var(--ink,#53233e)}
    #mainNav #dh-budget.dh-nav-v24 .dh-nav-group{display:grid;gap:4px;margin:0;padding:0;border:0;min-width:0}
    #mainNav #dh-budget.dh-nav-v24 .dh-nav-children{display:grid;gap:2px;margin:0 0 0 16px;padding-left:6px;border-left:1px solid #bf95c3aa;min-width:0}
    #mainNav #dh-budget.dh-nav-v24 .dh-nav-sub{font-size:11.5px;line-height:1.45;padding:2px 0;color:#80538e;font-weight:400;font-style:normal;min-height:0;min-width:0;overflow-wrap:break-word}
    #mainNav #dh-budget.dh-nav-v24 .dh-nav-sub-text{display:inline-block;padding:0;background:none;opacity:1;font:inherit;line-height:inherit;color:inherit;transform:skewX(-6deg);transform-origin:left center;max-width:100%;border:0;white-space:normal;text-align:left}
    #mainNav #dh-budget.dh-nav-v24 .dh-nav-sub .dh-nav-last,
    #mainNav #dh-budget.dh-nav-v24 .dh-nav-sub .dh-nav-arrow{display:inline;padding:0;background:none;opacity:1;font:inherit;line-height:inherit;color:inherit;border:0;white-space:nowrap}
    #mainNav #dh-budget.dh-nav-v24 .dh-nav-sub .dh-nav-arrow{font-size:.9em;font-style:normal}
    html[data-theme=night] #mainNav #dh-budget.dh-nav-v24 .dh-nav-sub,html[data-theme=contrast] #mainNav #dh-budget.dh-nav-v24 .dh-nav-sub,html.focus-mode #mainNav #dh-budget.dh-nav-v24 .dh-nav-sub{color:var(--ink)}
    #mainNav #dh-budget.dh-nav-v24 .dh-nav-sub:hover,#mainNav #dh-budget.dh-nav-v24 .dh-nav-sub:focus-visible{background:#f3dce9;color:#85002f}
    /* Mobile: two controls, one aligned capsule. The original click/keyboard
       handlers remain attached to the same buttons, without duplicated events. */
    @media(max-width:700px){
      #mainNav.dh-nav-v24-root .dh-menu{display:grid;grid-template-columns:minmax(0,1fr) 44px;align-items:stretch;gap:0;width:100%;min-width:0}
      #mainNav.dh-nav-v24-root .dh-menu>a{display:flex;align-items:center;justify-content:center;grid-column:1;grid-row:1;min-height:44px;height:auto;box-sizing:border-box;padding:8px 4px 8px 44px;line-height:1.3;border-radius:999px 0 0 999px}
      #mainNav.dh-nav-v24-root .dh-toggle{display:flex;align-items:center;justify-content:center;grid-column:2;grid-row:1;width:44px;min-height:44px;height:auto;padding:0;box-sizing:border-box;border-radius:0 999px 999px 0}
      #mainNav.dh-nav-v24-root .dh-toggle svg{width:13px;height:13px;flex:none}
      #mainNav.dh-nav-v24-root>a{display:flex;align-items:center;justify-content:center;min-height:44px;box-sizing:border-box;line-height:1.3}
      #mainNav.dh-nav-v24-root .dh-drop{grid-column:1/-1;grid-row:2;width:100%;min-width:0;box-sizing:border-box}
      #mainNav #dh-budget.dh-nav-v24{width:100%;max-height:none;overflow:visible;padding:12px 14px;gap:5px}
      #mainNav #dh-budget.dh-nav-v24>a,#mainNav #dh-budget.dh-nav-v24 a.dh-nav-group-title{display:flex;align-items:center;min-height:44px;padding:6px 4px;box-sizing:border-box}
      #mainNav #dh-budget.dh-nav-v24 .dh-nav-group{gap:3px}
      #mainNav #dh-budget.dh-nav-v24 .dh-nav-children{gap:1px}
      #mainNav #dh-budget.dh-nav-v24 .dh-nav-sub{display:flex;align-items:center;min-height:44px;padding:6px 2px;font-size:12px;box-sizing:border-box}
    }
    #pacote-personalizado{scroll-margin-top:24px}
  `;
  function makeLink([label, href], className = '') {
    const el = document.createElement(href ? 'a' : 'span');
    if (className === 'dh-nav-sub') {
      // Keep the final word and arrow together at every responsive width.
      const phrase = document.createElement('span');
      phrase.className = 'dh-nav-sub-text';
      const at = label.lastIndexOf(' ');
      const begin = at < 0 ? '' : label.slice(0, at + 1);
      const last = document.createElement('span');
      last.className = 'dh-nav-last';
      last.textContent = label.slice(at + 1);
      const arrow = document.createElement('span');
      arrow.className = 'dh-nav-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '\u00a0↗';
      last.append(arrow);
      if (begin) phrase.append(document.createTextNode(begin));
      phrase.append(last);
      el.append(phrase);
      el.setAttribute('aria-label', label);
    } else {
      el.textContent = label;
    }
    if (href) el.setAttribute('href', href);
    if (className) el.className = className;
    return el;
  }
  function itemNode(item, isCoverQuote) {
    if (Array.isArray(item)) {
      // Preserve the existing "Capas" shortcut on its own quote page.
      if (isCoverQuote && item[1] === 'orcamentos.html#capas') return makeLink([item[0], 'orcamento-capas.html']);
      return makeLink(item);
    }
    const group = document.createElement('div');
    group.className = 'dh-nav-group';
    group.append(makeLink(item.title, 'dh-nav-group-title'));
    const sub = document.createElement('div');
    sub.className = 'dh-nav-children';
    item.children.forEach(row => sub.append(makeLink(row, 'dh-nav-sub')));
    group.append(sub);
    return group;
  }
  function setLink(el, [label, href]) {
    if (!el) return;
    el.textContent = label;
    el.setAttribute('href', href);
  }
  function openCustom() {
    if (location.hash !== '#pacote-personalizado') return;
    const drawer = document.getElementById('pacote-personalizado');
    if (!drawer) return;
    drawer.open = true;
    requestAnimationFrame(() => drawer.scrollIntoView({block:'start', behavior:'instant'}));
  }
  function mount() {
    const nav = document.getElementById('mainNav');
    if (!nav) return;
    const budget = document.getElementById('dh-budget');
    const portfolio = document.getElementById('dh-portfolio');
    const top = [...nav.children].filter(el => el.tagName === 'A');
    setLink(top[0], menu.home);
    setLink(top[1], menu.ready);
    const isCoverQuote = location.pathname.endsWith('/orcamento-capas.html');
    for (const [drop, section] of [[portfolio, menu.portfolio], [budget, menu.budget]]) {
      if (!drop) continue;
      const parent = drop.parentElement;
      setLink(parent.querySelector(':scope > a'), section.title);
      parent.querySelector('.dh-toggle')?.setAttribute('aria-label', 'Abrir opções de ' + section.title[0]);
      drop.replaceChildren(...section.items.map(item => itemNode(item, isCoverQuote)));
    }
    if (budget) {
      budget.classList.add('dh-nav-v24');
      nav.classList.add('dh-nav-v24-root');
      nav.setAttribute('data-dh-nav-version','24');
      const style = document.createElement('style');
      style.id = 'dh-nav-v24-style';
      style.textContent = css;
      document.head.append(style);
    }
    openCustom();
    window.addEventListener('hashchange', openCustom);
    // Handles repeated clicks on the same anchor (hashchange would not fire).
    nav.addEventListener('click', event => {
      const a = event.target.closest('a');
      if (a && new URL(a.href, location.href).pathname === location.pathname &&
          a.hash === '#pacote-personalizado') requestAnimationFrame(openCustom);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();
