# Style Global (`TyagoAlves/style`)

Repositório único centralizado para o **estilo de cabeçalho, menu e rodapé** de todas as páginas de `tyagoalves.github.io`, `projetos/*`, `wintools` e futuros repositórios.

## Como usar em qualquer página

No `<head>`:
```html
<link rel="stylesheet" href="https://tyagoalves.github.io/style/style.css?v=1">
```

No `<body>` (onde ficam o header e o footer):
```html
<div id="site-navbar"></div>
...
<div id="site-footer"></div>
<script src="https://tyagoalves.github.io/style/layout.js?v=1" data-active="projetos"></script>
```
