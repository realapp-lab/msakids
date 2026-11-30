# MSA Kids — Aventura Musical

Aplicativo web infantil instalável (PWA), feito como site estático. A criança informa o nome, pode escolher uma foto e um mascote; depois acessa os mundos musicais, fases narradas e o botão **Resumo**.

## Testar no computador

1. Extraia o ZIP ou baixe os arquivos do repositório.
2. Abra um terminal dentro desta pasta e execute:

   ```bash
   python -m http.server 8000
   ```

3. Abra `http://localhost:8000` no navegador.

Não use duplo clique em `index.html`: recursos como service worker, câmera e instalação do PWA precisam de `localhost` ou HTTPS.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie **o conteúdo desta pasta** para a raiz do repositório, incluindo `index.html`, `manifest.json`, `sw.js`, `assets/`, `.nojekyll` e este README.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**, selecione a branch `main` e a pasta `/ (root)`, e salve.
5. Aguarde a publicação e abra o endereço HTTPS informado pelo GitHub. Para instalar, use a opção “Instalar aplicativo” ou “Adicionar à tela inicial” do navegador.

Os caminhos dos recursos são relativos, então funcionam também no endereço de projeto do GitHub Pages. O service worker usa cache versionado para permitir a abertura offline após a primeira visita online.

## Conteúdo e funcionamento

- Telas de entrada ilustradas, campo de nome, câmera/galeria e seleção de seis mascotes.
- Resumo com 16 páginas ilustradas e explicações faladas.
- Dezesseis fases musicais com atividades de escuta, áudio e instruções em português.
- O mascote escolhido acompanha a criança nas telas e mensagens de voz.
- A fala seleciona automaticamente a melhor voz em português disponível no aparelho e usa velocidade e entonação mais próximas da conversa. A naturalidade ainda varia conforme o navegador e as vozes instaladas; é necessário tocar na tela antes de o navegador liberar áudio.
- A tela de entrada permite escolher novamente o perfil da criança; nome, mascote, estrelas e última fase ficam salvos localmente no navegador para retomar a aventura no mesmo aparelho.
- O resumo identifica a criança e o mascote, e as explicações são narradas antes dos exemplos sonoros. A voz depende das vozes em português disponíveis no aparelho; não há sincronização entre aparelhos ou contas.

## Estrutura

- `index.html` — entrada e casca do aplicativo.
- `assets/experience.js` e `assets/experience.css` — conteúdo e telas das fases.
- `assets/` — ilustrações, páginas do resumo, ícones e recursos locais.
- `manifest.json` e `sw.js` — instalação PWA e cache offline.

Este pacote contém somente os materiais necessários para executar e publicar o aplicativo; não inclui os PDFs de referência enviados na conversa.
