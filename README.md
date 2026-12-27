# 500 Lab – site do canal

Site do canal [500 Lab](https://www.youtube.com/@500Labb): testes de Linux, macOS, Windows, servidores e IA.

Feito com [React](https://react.dev) e [Vite](https://vite.dev).

## Estrutura

```
index.html            título, descrição e fontes
public/favicon.svg    ícone da aba
src/App.jsx           ordem das seções
src/components/       um componente por seção, mais os reutilizáveis
src/data/             conteúdo: vídeos, setup, temas e links
plugins/              busca dos últimos vídeos do canal no build
src/hooks/            animação de rolagem e troca de página
src/assets/img/       fotos do setup e capas dos vídeos
src/styles.css        cores, layout, animações e ajustes para celular
```

## Rodar localmente

Precisa do Node.js 22.12 ou mais novo.

```bash
npm install
npm run dev      # desenvolvimento, em http://localhost:5173
npm run build    # gera o site final em dist/
npm run preview  # confere o resultado do build
```

O `index.html` não abre mais direto no navegador: use um dos comandos acima.

## Publicar no GitHub Pages

```bash
git init
git add .
git commit -m "Site do 500 Lab"
git branch -M main
git remote add origin https://github.com/quinhentoslab/500lab-site.git
git push -u origin main
```

No GitHub, em **Settings → Pages → Source**, escolha **GitHub Actions**. A cada push na `main`, o workflow `.github/workflows/deploy.yml` gera e publica o site em `https://quinhentoslab.github.io/500lab-site/`. Se o primeiro push foi antes dessa configuração, rode o workflow de novo na aba **Actions**.

Na Vercel, Netlify ou Cloudflare Pages, importe o repositório com o comando `npm run build` e a pasta de saída `dist`.

## Editando

- **Cor de destaque:** `--accent-rgb` e `--accent-hover`, no topo de `src/styles.css` (o favicon tem a cor própria em `public/favicon.svg`).
- **Vídeos:** automáticos. O build busca os 4 últimos vídeos longos do canal (sem Shorts e lives), e o workflow roda de hora em hora. As palavras que definem as tags ficam em `plugins/youtube-videos.js`. A lista de `src/data/videos.js` é só a reserva para quando o YouTube não responde.
  - Se o repositório ficar 60 dias sem atividade, o GitHub desativa o agendamento. Reative na aba **Actions**.
- **Itens do setup:** `src/data/setup.js`, com foto, nome, descrição e link de afiliado do Mercado Livre.
- **Wallpapers:** a galeria abre em `#wallpapers`. Para adicionar um, coloque a imagem original em `public/wallpapers/`, uma miniatura `.webp` de 800 px de largura em `src/assets/wallpapers/` e os dados em `src/data/wallpapers.js`.
- **Temas:** `src/data/topics.js`.
- **E-mail, YouTube e GitHub:** `src/data/links.js`.
