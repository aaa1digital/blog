(function () {
  var toggle = document.getElementById('search-toggle');
  var overlay = document.getElementById('search-overlay');
  var input = document.getElementById('search-input');
  var results = document.getElementById('search-results');
  var resultTemplate = document.getElementById('search-result-template');
  var messageTemplate = document.getElementById('search-message-template');
  if (!toggle || !overlay || !input || !results) return;

  var pagefind = null;
  var loadFailed = false;

  function isOpen() {
    return !overlay.classList.contains('hidden');
  }

  function open() {
    overlay.classList.replace('hidden', 'flex');
    input.focus();
    if (!pagefind && !loadFailed) {
      // The index only exists in production builds (`npm run build`);
      // under `hugo server` this import 404s and search degrades gracefully.
      import('/pagefind/pagefind.js')
        .then(function (mod) {
          pagefind = mod;
          pagefind.init();
          if (input.value.trim()) runSearch();
        })
        .catch(function () {
          loadFailed = true;
          showMessage('Search index not available.');
        });
    }
  }

  function close() {
    overlay.classList.replace('flex', 'hidden');
    results.classList.add('hidden');
    results.replaceChildren();
    input.value = '';
  }

  function showMessage(text) {
    var node = messageTemplate.content.cloneNode(true);
    node.querySelector('.menu-title').textContent = text;
    results.replaceChildren(node);
    results.classList.remove('hidden');
  }

  function render(items) {
    if (!items.length) {
      showMessage('No results');
      return;
    }
    results.replaceChildren();
    items.forEach(function (data) {
      var node = resultTemplate.content.cloneNode(true);
      node.querySelector('a').href = data.url;
      node.querySelector('.search-result-title').textContent =
        (data.meta && data.meta.title) || data.url;
      node.querySelector('.search-result-excerpt').innerHTML = data.excerpt;
      results.appendChild(node);
    });
    results.classList.remove('hidden');
  }

  function runSearch() {
    var query = input.value.trim();
    if (!query) {
      results.classList.add('hidden');
      results.replaceChildren();
      return;
    }
    if (!pagefind) {
      if (loadFailed) showMessage('Search index not available.');
      return;
    }
    pagefind.debouncedSearch(query).then(function (search) {
      if (search === null) return; // superseded by a newer keystroke
      Promise.all(
        search.results.slice(0, 8).map(function (r) { return r.data(); })
      ).then(render);
    });
  }

  toggle.addEventListener('click', function () {
    if (isOpen()) close();
    else open();
  });

  input.addEventListener('input', runSearch);

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isOpen()) input.focus();
      else open();
    } else if (e.key === 'Escape' && isOpen()) {
      close();
    }
  });

  document.addEventListener('click', function (e) {
    if (!isOpen()) return;
    if (e.target.closest('#search-overlay, #search-toggle, #search-results')) return;
    close();
  });
})();
