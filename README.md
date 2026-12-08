# Dr. José Darlan

Landing page editorial em português para neurologia em Jundiaí. Retratos com iluminação corrigida, extensão do corpo e remoção de fundo/textos, conforme solicitado. Layout responsivo, WhatsApp, FAQ acessível, imagens WebP, fontes locais e SEO.

## Executar

Node 20 ou superior. Não há dependências de produção.

```sh
npm run check
npm run build
npm run dev
```

A prévia fica em http://127.0.0.1:4173. Na Vercel: build `npm run build`, diretório `dist`, framework `Other`. O arquivo `vercel.json` contém a configuração.

## Editar

- `content.mjs`: identificação, contatos, serviços, orientações e perguntas.
- `sections.mjs` e `ui.mjs`: seções e componentes HTML.
- `build.mjs`: metadados e geração.
- `styles.css`: composição, responsividade e alternativas de acessibilidade.
- `app.js`: cenas com progresso local, pinagem adaptativa, galeria, controle de movimento e CTA móvel.
- `DESIGN.md`: composição, animações e verificação da revisão.
- `ASSETS.md`: origem e tratamento dos retratos.

O build recalcula o hash de segurança dos dados estruturados em `vercel.json`.

## Conteúdo verificado

Contato e endereço: [site original](https://drjosedarlan.com.br/). Identificação e registros: anexo fornecido e [perfil público](https://www.doctoralia.com.br/perfil/jose-darlan-pinheiro-domingues). Formação: site original e [currículo público indexado](https://www.escavador.com/sobre/7078512/jose-darlan-pinheiro-domingues).

Não foram importados pixels, scripts de terceiros, avaliações de pacientes ou métricas de conversão. A nova hospedagem não modifica o domínio original.

Fontes: Bodoni Moda e Manrope, distribuídas pelo [Google Fonts](https://fonts.google.com/), sob SIL Open Font License. O favicon usa o símbolo do site original. Os retratos e a identidade do médico são de uso deste projeto, sem licença de reutilização por terceiros.
