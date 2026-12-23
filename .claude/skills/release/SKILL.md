---
name: release
description: Lança uma nova versão da extensão (lint, versão, commit, push, tag, release no GitHub e pacote para o AMO).
argument-hint: "[versão, ex.: 0.4.0]"
disable-model-invocation: true
---

# Lançar uma versão

Versão pedida (pode estar vazia): $ARGUMENTS

Pare e avise o usuário se qualquer passo falhar. Não force push nem mova tags já publicadas.

## 1. Conferir

- `git fetch origin --tags`, `git status -sb`, `git diff` e `git log <última tag>..HEAD --oneline`.
  Pare se não estiver na `master`, se ela estiver atrás do `origin` ou se não houver nada a lançar.
- `npx --yes web-ext lint`: precisa ter 0 erros. Avisos já conhecidos: `MISSING_ADDON_ID` e
  `MISSING_DATA_COLLECTION_PERMISSIONS`. Informe qualquer outro.
- Se o usuário ainda não disse que testou estas mudanças no WhatsApp Web real, pergunte e espere.

## 2. Versão

Sem versão pedida, sugira uma: funcionalidade nova aumenta o segundo número (0.3.0 → 0.4.0);
só correções, o terceiro (0.3.0 → 0.3.1). Confirme que a tag ainda não existe.

Mostre a versão, os arquivos que entram no commit e o rascunho das notas, e espere a aprovação
do usuário antes de continuar.

## 3. Commit e push

- Atualize `version` no `manifest.json`.
- Adicione os arquivos pelo nome e faça o commit em inglês, com prefixo `feat:` ou `fix:`.
- `git push origin master`

## 4. Tag e release

A tag é só o número, **sem "v"** (`0.4.0`).

- `git tag -a X.Y.Z -m "X.Y.Z"` e `git push origin refs/tags/X.Y.Z`
- `gh release create X.Y.Z --verify-tag --title "X.Y.Z" --notes-file <arquivo>`

Notas em inglês, para quem usa a extensão, só com as seções necessárias: `## Added`,
`## Changed`, `## Fixed`, `## Removed`. Explique toda permissão nova. Grave o arquivo de notas
fora do repositório.

## 5. Pacote para o AMO

- `npx --yes web-ext build --overwrite-dest --ignore-files CLAUDE.md README.md`
- Liste o conteúdo do `.zip` e confirme que só há arquivos da extensão.

## 6. Resumo

Informe o link da release, o commit e o caminho do `.zip`. Lembre que o envio ao AMO é manual,
como nova versão na página da extensão que já existe.
