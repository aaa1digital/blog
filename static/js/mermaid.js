(function () {
  var codeBlocks = document.querySelectorAll('pre > code.language-mermaid, pre > code[data-lang="mermaid"]');
  if (codeBlocks.length === 0) return;

  var sources = [];
  codeBlocks.forEach(function (code) {
    var pre = code.parentElement;
    var div = document.createElement('div');
    div.className = 'mermaid';
    div.textContent = code.textContent;
    pre.replaceWith(div);
    sources.push(div);
  });

  var isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  var themeVariables = isDark
    ? {
        primaryColor: '#ffe600',
        primaryTextColor: '#111111',
        primaryBorderColor: '#111111',
        lineColor: '#b8b5a5',
        secondaryColor: '#00e5ef',
        secondaryTextColor: '#111111',
        tertiaryColor: '#202020',
        tertiaryTextColor: '#f6f4e8',
        textColor: '#f6f4e8',
        background: '#111111',
        noteBkgColor: '#36311a',
        noteTextColor: '#f6f4e8',
        noteBorderColor: '#aa9c42',
        actorBkg: '#ffe600',
        actorTextColor: '#111111',
        actorBorder: '#111111',
        signalColor: '#b8b5a5',
        signalTextColor: '#f6f4e8',
        labelBoxBkgColor: '#36311a',
        labelBoxBorderColor: '#aa9c42',
        labelTextColor: '#f6f4e8',
        loopTextColor: '#f6f4e8',
        activationBkgColor: '#ffe600',
        activationBorderColor: '#111111',
        sequenceNumberColor: '#111111',
        edgeLabelBackground: '#202020',
        clusterBkg: '#202020',
        clusterBorder: '#aa9c42',
        titleColor: '#f6f4e8',
        fontFamily: "'Source Sans 3', sans-serif",
      }
    : {
        primaryColor: '#ffe600',
        primaryTextColor: '#111111',
        primaryBorderColor: '#111111',
        lineColor: '#4b4614',
        secondaryColor: '#ff63b8',
        secondaryTextColor: '#111111',
        tertiaryColor: '#fffbd1',
        tertiaryTextColor: '#111111',
        textColor: '#111111',
        background: '#faf9f4',
        noteBkgColor: '#fffbd1',
        noteTextColor: '#111111',
        noteBorderColor: '#918224',
        actorBkg: '#ffe600',
        actorTextColor: '#111111',
        actorBorder: '#111111',
        signalColor: '#4b4614',
        signalTextColor: '#111111',
        labelBoxBkgColor: '#ffe600',
        labelBoxBorderColor: '#918224',
        labelTextColor: '#111111',
        loopTextColor: '#111111',
        activationBkgColor: '#ff63b8',
        activationBorderColor: '#111111',
        sequenceNumberColor: '#fffbd1',
        edgeLabelBackground: '#fffbd1',
        clusterBkg: '#fffbd1',
        clusterBorder: '#918224',
        titleColor: '#111111',
        fontFamily: "'Source Sans 3', sans-serif",
      };

  import('https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs')
    .then(function (mod) {
      mod.default.initialize({
        startOnLoad: false,
        theme: 'base',
        themeVariables: themeVariables,
      });
      mod.default.run();
    })
    .catch(function () {
      document.querySelectorAll('.mermaid').forEach(function (el) {
        el.style.visibility = 'visible';
      });
    });
})();
