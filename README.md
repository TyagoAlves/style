# Style Global (`TyagoAlves/style`)

Repositório único centralizado para o **estilo de cabeçalho, menu e rodapé** de todas as páginas de `tyagoalves.github.io`, `projetos/*`, `wintools` e futuros repositórios.

## Como usar em qualquer página

No `<head>` (inclua o snippet anti-FOUC antes dos estilos para restaurar o tema salvo sem piscar a tela):

```html
<script>
  (function () {
    try {
      var saved = localStorage.getItem("tyagoalves-theme") || localStorage.getItem("wintools-theme");
      document.documentElement.setAttribute("data-theme", (saved === "light" || saved === "dark") ? saved : "dark");
    } catch (e) {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  })();
</script>
<link rel="stylesheet" href="https://tyagoalves.github.io/style/style.css?v=2">
```

No `<body>` (pontos de montagem do header e do footer):

```html
<div id="site-navbar"></div>
...
<div id="site-footer"></div>
<script src="https://tyagoalves.github.io/style/layout.js?v=2" data-active="projetos"></script>
```

## Recursos inclusos

- Cabeçalho sticky único (`67px` no desktop) com avatar, navegação (`Início`, `Blog & Guias`, `Projetos`, `Sobre`, `Contato`), seletor Claro/Escuro e menu mobile responsivo (`Escape` e clique fora fecham o menu).
- Sincronização de tema via `localStorage` (`tyagoalves-theme` e `wintools-theme`), inclusive entre abas abertas em tempo real (`storage` event) e com fallback automático caso o snippet no `<head>` não seja incluído.
- Rodapé padrão de 4 colunas com altura consistente entre páginas, links absolutos e `scroll-margin-top` para âncoras não ficarem sob o menu fixo.
- Atributo `data-active`: aceita `inicio`, `guias`, `projetos`, `sobre` ou `contato`.
