# Sidebar Cleaner for WhatsApp

Extensão para Firefox (Manifest V2) que esconde botões da barra lateral do WhatsApp Web, à escolha do usuário:
Status, Channels, Communities, Calls e Meta AI.
Publicada em https://addons.mozilla.org/addon/block-whatsapp-status/

## Arquitetura

Sem build nem dependências.

- `defaults.js`: itens e valores padrão (só Status escondido). Usado pelo popup e pelo content script.
- `popup.html` / `popup.css` / `popup.js`: opções, salvas em `storage.local`.
- `content.js`: copia as escolhas para `<html data-hide-icons="...">` e reage a mudanças.
- `hide-icons.css`: esconde os botões conforme esse atributo. Prefira CSS a manipular
  o DOM: a regra continua valendo quando o WhatsApp recria o elemento.
- `icons/icon.svg`: ícone original, usado na barra do Firefox. Ao mudá-lo, gere de novo os
  `icon-48/96/128.png` com `rsvg-convert -w N -h N icons/icon.svg -o icons/icon-N.png`.

Para adicionar um item: `defaults.js`, um `<label>` em `popup.html` e um bloco em `hide-icons.css`.

## Seletores

- O HTML do WhatsApp muda sem aviso. Se o botão voltar a aparecer, inspecione-o
  e atualize os seletores em `hide-icons.css`.
- Prefira `data-icon` a `title`/`aria-label`, que podem mudar com o idioma.
- Não use `[data-icon^="status-"]`: pode esconder ícones de recibo de mensagem.

## Testar

- Lint: `npx web-ext lint`
- Página simulada, antes do teste manual: monte fora do repositório um HTML com a
  estrutura da barra lateral (`header` com botões e `data-icon`) e um `#main header`,
  inclua o `hide-icons.css`, defina `data-hide-icons` no `<html>` e renderize com
  `firefox --headless --no-remote --profile <pasta temporária> --screenshot <saída.png> file://<página>`.
  Confira que só os itens escolhidos somem, sem deixar espaço.
- Manual: em `about:debugging#/runtime/this-firefox`, carregue o `manifest.json`
  como extensão temporária e abra o WhatsApp Web (exige login).

## Publicar

Use `/release`. As tags não têm "v" (`0.3.0`). O envio ao AMO é manual.
Não adicione permissões sem necessidade.
