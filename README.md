# Menu & Footer Único (`TyagoAlves/menu`)

Arquivo único centralizado que renderiza o **cabeçalho (`<header class="site">`)** e o **rodapé (`<footer>`)** padrão em todas as páginas de `tyagoalves.github.io`, `projetos/*`, `wintools` e futuros repositórios.

## Como usar em qualquer página

```html
<header class="site" id="site-header"></header>
...
<footer id="contato"></footer>
<script src="https://tyagoalves.github.io/menu/menu.js?v=1"></script>
```

## O que este arquivo controla

- Logo, avatar e navegação padrão (`Início`, `Blog & Guias`, `Projetos`, `Sobre`, `Contato`)
- Botão de tema Claro/Escuro sincronizado (`tyagoalves-theme` e `wintools-theme`)
- Menu hambúrguer responsivo (`#menu-toggle`)
- Rodapé padrão de 4 colunas com links absolutos
