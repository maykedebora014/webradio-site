# Site de Web Rádio pronto para GitHub / Netlify

Este projeto é um site estático para web rádio online com:

- player ao vivo
- programação
- pedidos musicais por WhatsApp
- notícias
- contato
- visual responsivo

## Como configurar

### 1. Edite o arquivo `config.js`

Troque principalmente:

- `siteTitle`
- `streamUrl`
- `whatsappNumber`
- `whatsappMessage`

### 2. Teste no navegador

Basta abrir o arquivo `index.html`.

### 3. Publicar no GitHub

Envie estes arquivos para um repositório:

- `index.html`
- `style.css`
- `script.js`
- `config.js`
- `README.md`

### 4. Publicar no Netlify

No Netlify, escolha o repositório e publique.

Como é um site estático, não precisa de build.

## Observação importante

O player só vai tocar de verdade quando você colocar a URL correta do streaming da sua rádio em `config.js`.
