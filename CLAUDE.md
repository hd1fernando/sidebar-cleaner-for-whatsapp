# BlockWhatsAppStatus

Extensão para Firefox (Manifest V2) que esconde o botão de Status do WhatsApp Web.
Publicada em https://addons.mozilla.org/addon/block-whatsapp-status/

## Arquitetura

Não há JavaScript nem build. O `manifest.json` injeta `hide-status.css` em
`https://web.whatsapp.com/*`. Prefira CSS a JS: a regra continua valendo quando
o WhatsApp recria o elemento.

## Seletores

- O HTML do WhatsApp muda sem aviso. Se o botão voltar a aparecer, inspecione-o
  e atualize os seletores em `hide-status.css`.
- Prefira `data-icon` a `title`/`aria-label`, que podem mudar com o idioma.
- Não use `[data-icon^="status-"]`: pode esconder ícones de recibo de mensagem.

## Testar

- Lint: `npx web-ext lint`
- Manual: em `about:debugging#/runtime/this-firefox`, carregue o `manifest.json`
  como extensão temporária e abra o WhatsApp Web (exige login).

## Publicar

Aumente `version` no `manifest.json` antes de enviar uma nova versão ao AMO.
Não adicione permissões sem necessidade.
