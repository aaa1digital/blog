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

  // Mermaid derives some SVG colours internally and expects sRGB hex values.
  // These are the sRGB equivalents of the OKLCH palette in main.css.
  var ink = '#111111';
  var yellow = '#ffda00';
  var pink = '#ff8dc6';
  var text = isDark ? '#f6f4e8' : ink;
  var surface = isDark ? '#303030' : '#f1efe7';
  var background = isDark ? '#272727' : '#faf9f4';
  var line = isDark ? '#b8b5a5' : '#59564b';

  var themeVariables = {
    darkMode: isDark,
    primaryColor: yellow,
    primaryTextColor: ink,
    primaryBorderColor: ink,
    lineColor: line,
    secondaryColor: isDark ? '#05c5cd' : pink,
    secondaryTextColor: ink,
    tertiaryColor: surface,
    tertiaryTextColor: text,
    textColor: text,
    background: background,
    noteBkgColor: surface,
    noteTextColor: text,
    noteBorderColor: line,
    actorBkg: yellow,
    actorTextColor: ink,
    actorBorder: ink,
    signalColor: line,
    signalTextColor: text,
    labelBoxBkgColor: surface,
    labelBoxBorderColor: line,
    labelTextColor: text,
    loopTextColor: text,
    activationBkgColor: isDark ? yellow : pink,
    activationBorderColor: ink,
    sequenceNumberColor: ink,
    edgeLabelBackground: surface,
    clusterBkg: surface,
    clusterBorder: line,
    titleColor: text,
    fontFamily: "'Source Sans 3', sans-serif",
  };

  import('https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs')
    .then(function (mod) {
      mod.default.initialize({
        startOnLoad: false,
        theme: 'base',
        themeVariables: themeVariables,
      });
      return mod.default.run({ nodes: sources }).then(function () {
        // Mermaid's authored class rules are ID-scoped and important. Set the
        // paints and labels without changing the diagram's structure.
        var nodeColours = [
          ['.red', '--diagram-red'],
          ['.loadbalancer', '--diagram-pink'],
          ['.blue, .container', '--diagram-cyan'],
          ['.worker', '--diagram-violet'],
          ['.thread', '--diagram-lime'],
          ['.white', '--diagram-neutral'],
        ];
        sources.forEach(function (diagram) {
          diagram.querySelectorAll('.node').forEach(function (node) {
            var role = nodeColours.find(function (entry) { return node.matches(entry[0]); });
            var fill = role ? role[1] : '--brand-yellow';
            node.querySelectorAll(':scope > :is(rect, circle, ellipse, polygon, path)').forEach(function (shape) {
              shape.style.setProperty('fill', 'var(' + fill + ')', 'important');
              shape.style.setProperty('stroke', 'var(--color-base-content)', 'important');
            });
            node.querySelectorAll('.nodeLabel, .nodeLabel p').forEach(function (label) {
              label.style.setProperty('color', 'var(--brand-ink)', 'important');
            });
            node.querySelectorAll('text, tspan').forEach(function (label) {
              label.style.setProperty('fill', 'var(--brand-ink)', 'important');
            });
          });
        });
      });
    })
    .catch(function () {
      document.querySelectorAll('.mermaid').forEach(function (el) {
        el.style.visibility = 'visible';
      });
    });
})();
