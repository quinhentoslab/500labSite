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
api/                  função da Vercel com o número de inscritos atual
plugins/              busca dos últimos vídeos do canal no build
src/hooks/            animação de rolagem, troca de página, tema claro/escuro e efeitos do mouse
src/shell/            pastas e comandos do terminal interativo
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

- **Cores:** no topo de `src/styles.css`. O verde-limão (`--lime*`) vale para os dois temas; os blocos "Tema claro" e "Tema escuro" definem o resto.
- **Logo:** o frasco está em `src/components/Logo.jsx` (cabeçalho, rodapé e tampa do notebook) e, separado, em `public/favicon.svg`.
- **Animações 3D:** em CSS, sem biblioteca. O notebook (usado no topo e no Sobre) está em `src/components/Laptop.jsx`, os cubos em `Cube.jsx`, a faixa corrida em `Marquee.jsx`, o fundo em `Background.jsx` e os efeitos do mouse em `src/hooks/useMouseEffects.js`. Quem pede menos movimento no sistema vê tudo parado.
- **Tema claro/escuro:** segue o sistema de quem visita até a pessoa escolher pelo botão do cabeçalho; a escolha fica salva no navegador (`src/hooks/useTheme.js`).
- **Vídeos:** automáticos. O build busca os 4 últimos vídeos longos do canal (sem Shorts e lives), e o workflow roda de hora em hora. As palavras que definem as tags ficam em `plugins/youtube-videos.js`. A lista de `src/data/videos.js` é só a reserva para quando o YouTube não responde.
  - Se o repositório ficar 60 dias sem atividade, o GitHub desativa o agendamento. Reative na aba **Actions**.
- **Inscritos:** automático, lido da página do canal. Na Vercel, o site busca o número atual em `api/subscribers.js` ao abrir e a cada 30 segundos, sem precisar de novo deploy. No GitHub Pages, vale o número do último build. Se o YouTube não responder em nenhum dos dois, o contador não aparece.
- **Itens do setup:** `src/data/setup.js`, com foto, nome, descrição e link de afiliado do Mercado Livre.
- **Guia em PDF:** `src/data/guide.js`, com o link de pagamento (`checkoutUrl`), o preço e os textos. Sem o link, o botão mostra "Em breve". Não coloque o PDF no repositório: ele ficaria aberto para qualquer um baixar.
- **Wallpapers:** a galeria abre em `#wallpapers`. Para adicionar um, coloque a imagem original em `public/wallpapers/`, uma miniatura `.webp` de 800 px de largura em `src/assets/wallpapers/` e os dados em `src/data/wallpapers.js`.
- **Terminal interativo:** as pastas saem dos dados acima (`src/shell/files.js`), então os vídeos novos aparecem sozinhos. Para criar um comando, acrescente em `src/shell/commands.js`; ele entra no `help` quando tem `about`.
- **Temas:** `src/data/topics.js`. **Sobre:** `src/data/about.js`.
- **E-mail, YouTube e GitHub:** `src/data/links.js`.
