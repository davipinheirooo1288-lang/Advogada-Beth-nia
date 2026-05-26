# Bethania Belarmino Advocacia

Site estatico criado a partir dos templates visuais numerados em ordem.

## Estrutura

- `index.html`: conteudo, SEO, hotspots clicaveis no desktop e estrutura mobile.
- `styles.css`: layout desktop fiel aos templates, responsividade e visual mobile.
- `script.js`: menu mobile, FAQ em acordeao e mensagens personalizadas para WhatsApp.
- `vercel.json`: configuracao simples para publicar como site estatico na Vercel.

## Imagens

- `assets/templates/template-1.png` ate `assets/templates/template-7.png`: telas desktop oficiais, usadas como base visual.
- `assets/generated/`: recortes usados no mobile.
- `assets/source/original-template-full.png`: imagem vertical original de referencia.

## Como atualizar depois

1. Para trocar uma tela desktop, substitua o arquivo correspondente em `assets/templates/` mantendo o mesmo nome.
2. Se mudar uma foto importante no mobile, atualize o recorte em `assets/generated/` mantendo o mesmo nome.
3. Para alterar telefone/WhatsApp, edite `WHATSAPP_NUMBER` em `script.js` e os textos com `(11) 98162-1985` em `index.html`.
4. Para alterar Instagram, procure por `bethaniaadvogadacriminal` em `index.html`.
5. Depois de editar, rode `node --check script.js` e abra `index.html` no navegador para revisar.

## Publicacao

O projeto nao precisa de build. Na Vercel, publique a raiz do repositorio como site estatico.
