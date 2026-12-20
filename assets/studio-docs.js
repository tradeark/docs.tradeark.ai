(() => {
  const links = [...document.querySelectorAll('.md-select__link[hreflang]')];
  const current = document.documentElement.lang;
  if (location.pathname.endsWith('/zh/guides/exchange-okx/')) {
    for (const link of links) {
      if (link.hreflang === 'zh') continue;
      const prefix = link.hreflang === 'en' ? '' : '/' + link.hreflang;
      link.href = prefix + '/guides/connect-exchange-keys/okx/';
    }
  }
  const labels = {
    en: ['Method or path', 'Filter endpoints', 'endpoints'],
    de: ['Methode oder Pfad', 'Endpunkte filtern', 'Endpunkte'],
    fr: ['Méthode ou chemin', 'Filtrer les points de terminaison', 'résultats'],
    it: ['Metodo o percorso', 'Filtra endpoint', 'endpoint'],
    ja: ['メソッドまたはパス', 'エンドポイントを絞り込む', '件'],
    es: ['Método o ruta', 'Filtrar endpoints', 'resultados'],
    pt: ['Método ou caminho', 'Filtrar endpoints', 'resultados'],
    zh: ['输入方法或路径', '筛选接口', '个接口'],
    'zh-TW': ['輸入方法或路徑', '篩選介面', '個介面']
  };
  const [placeholder, filterLabel, unit] = labels[current] || labels.en;
  const directory = document.querySelector('.api-directory');
  const legacyPage = new Map([['#api-reference', 'reference/api'], ['#ai-risk-control', 'guides/ai-firewall']]).get(location.hash);
  if (legacyPage) {
    const target = document.querySelector(`.doc-start a[href*="${legacyPage}"]`);
    if (target) return location.replace(target.href);
  }
  document.querySelectorAll('.md-nav__link .md-ellipsis, .md-typeset h1, .api-directory li a, .md-typeset td a').forEach(el => {
    const node = el.firstChild;
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const match = node.textContent.trim().match(/^(GET|POST|WS|GET\/POST|PUT\/DELETE)\s+(\/\S+)$/);
    if (!match) return;
    const badges = match[1].split('/').map(method => {
      const badge = document.createElement('span');
      badge.className = 'http-method ' + method.toLowerCase();
      badge.textContent = method;
      return badge;
    });
    node.replaceWith(...badges, document.createTextNode(' ' + match[2]));
  });
  if (!directory) return;
  const groups = [...directory.querySelectorAll('h3')].map(title => ({
    title, list: title.nextElementSibling,
    items: [...title.nextElementSibling.querySelectorAll('li')]
  }));
  const toolbar = document.createElement('div');
  toolbar.className = 'endpoint-search';
  const input = document.createElement('input');
  input.type = 'search';
  input.placeholder = placeholder + ' · GET /health';
  input.setAttribute('aria-label', filterLabel);
  const count = document.createElement('output');
  count.setAttribute('aria-live','polite');
  toolbar.append(input, count);
  directory.before(toolbar);
  function filter() {
    const words = input.value.trim().toLowerCase().split(/\s+/);
    let total = 0;
    for (const {title, list, items} of groups) {
      let visible = 0;
      for (const item of items) {
        const text = (title.textContent + ' ' + item.textContent).toLowerCase();
        item.hidden = !words.every(word => text.includes(word));
        if (!item.hidden) visible++;
      }
      title.hidden = list.hidden = visible === 0;
      total += visible;
    }
    count.textContent = total + ' ' + (current === 'en' && total === 1 ? 'endpoint' : unit);
  }
  input.addEventListener('input', filter);
  window.addEventListener('hashchange', () => {
    const group = groups.find(g => '#' + encodeURIComponent(g.title.id) === location.hash);
    if (group && group.title.hidden) {
      input.value = '';
      filter();
      group.title.scrollIntoView();
    }
  });
  filter();
})();
