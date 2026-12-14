# MSA Aventuras Musicais — PWA

Versão instalável do jogo infantil, pronta para hospedagem como site estático e publicação no GitHub Pages. Inclui 16 fases/ilhas, os três mascotes, banner, páginas ilustradas dos resumos, fala pelo navegador, perfis e progresso individuais no mesmo aparelho, ícones e suporte offline após o primeiro carregamento completo. Nas fases, cada mascote fica sobre a plataforma lilás de clave de sol da nova ilha musical.

## Testar no computador

1. Extraia a pasta `msa-aventuras-pwa`.
2. Abra um terminal dentro dela e execute `python3 -m http.server 8000`.
3. Acesse `http://localhost:8000` no navegador. `localhost` permite testar o service worker.

Não abra o `index.html` diretamente como `file://`: instalação e modo offline precisam de HTTPS ou `localhost`.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (público se quiser que qualquer pessoa acesse).
2. Extraia o pacote e envie **o conteúdo da pasta do projeto** para a raiz do repositório, mantendo `index.html`, `manifest.webmanifest`, `sw.js`, `icons/` e `assets/` juntos.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**, selecione a branch `main` e a pasta `/(root)`, então salve.
5. Abra o endereço HTTPS mostrado pelo GitHub Pages. Na primeira visita, aguarde o carregamento e toque em **Instalar app** na tela inicial; se o navegador não oferecer instalação direta, o botão mostra como adicionar o aplicativo pelo menu do navegador.

Em iPhone/iPad, abra o site no Safari, toque em **Compartilhar → Adicionar à Tela de Início**. Para usar sem internet, abra o site online uma vez e aguarde as imagens terminarem de carregar.

## Notas

- Cada criança tem perfil, mascote e progresso próprios no armazenamento local do navegador/aparelho; os dados não são sincronizados entre dispositivos.
- Os resumos em áudio usam a melhor voz em português do Brasil disponível no navegador/aparelho, com ritmo e entonação ajustados para uma leitura mais natural. A voz e a naturalidade variam conforme as vozes instaladas no dispositivo.
- O jogo é estático: não requer banco de dados, conta, chave ou dependências adicionais.
