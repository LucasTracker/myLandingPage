# Lucas Souza — AI Engineer & LLM Researcher Portfolio

Site estático responsivo extraído do projeto **Minimalist AI Engineer Portfolio** no Google Stitch, com o design system **Obsidian Glass**, suporte bilíngue completo (`PT-BR` / `EN`) e configuração pronta para **GitHub Pages**.

## Estrutura

```text
.
├── .github/workflows/deploy.yml   # Deploy automático via GitHub Actions
├── .nojekyll                      # Desativa Jekyll no GitHub Pages
├── assets/                        # Retrato e logotipos de clientes extraídos do Stitch
├── css/styles.css                 # Tokens Obsidian Glass e breakpoints responsivos
├── js/app.js                      # Configuração de links e alternância PT-BR / EN
└── index.html                     # Página principal
```

## Personalizar links

Edite o objeto `SITE_LINKS` no topo de [`js/app.js`](js/app.js):

```js
const SITE_LINKS = {
  email: 'mailto:lucas@souzalabs.ai',
  github: 'https://github.com/SEU_USUARIO',
  linkedin: 'https://linkedin.com/in/SEU_USUARIO',
  repoTransAudio: 'https://github.com/SEU_USUARIO/transaudio',
  repoMyOwnScanner: 'https://github.com/SEU_USUARIO/myown-scanner',
  repoAinspec: 'https://github.com/SEU_USUARIO/ainspec',
};
```

## Publicar no GitHub Pages

1. Inicialize o repositório Git e faça push para a branch `main`:
   ```bash
   git init -b main
   git add .
   git commit -m "feat: initial portfolio from Google Stitch"
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
   git push -u origin main
   ```
2. No GitHub, acesse **Settings → Pages → Build and deployment → Source** e selecione **GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` publicará o site automaticamente.
