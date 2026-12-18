(() => {
  const zh = document.documentElement.lang.startsWith('zh');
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
  input.placeholder = zh ? '输入方法或路径，如 GET /health' : 'Method or path, e.g. GET /health';
  input.setAttribute('aria-label', zh ? '筛选接口' : 'Filter endpoints');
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
    count.textContent = zh ? total + ' 个接口' : total + (total === 1 ? ' endpoint' : ' endpoints');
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
