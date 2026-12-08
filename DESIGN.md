# Design

Página editorial conforme lp-pro, comparada com a [Dra. Erícia](https://dra-ericia.vercel.app/sobre.html) e o [Dr. Marcos Pitaluga](https://drmarcospitaluga.com.br/sobre-mim). A identidade verde e a tipografia do Dr. Darlan são preservadas.

## Direção

Retrato central e nome em escala editorial, com texto funcional em áreas próprias. Verde profundo #173e38, névoa #edf2ed, papel #f8f8f2 e celadon #d1dfd3. Bodoni Moda nos títulos, Manrope nos textos. Vidro com alpha e backdrop-filter, acompanhado de fallback opaco.

## Cenas

- Abertura: fundo independente, arco que expande de inset 16%/27% (9% no celular) e raio 600px até preencher o palco, órbitas, nome atrás do retrato transparente, esferas e nota de vidro com movimentos próprios.
- Manifesto: contraste e deslocamento palavra por palavra, ligados à posição local da seção.
- Atendimentos: galeria nativa com snap, legendas de vidro, botões, teclado e mensagens específicas no WhatsApp.
- Consulta: foto em coluna própria e cartões empilhados em três fases, com controles e altura medida pelo maior cartão.
- Apresentação: abertura circular de 23% a 95%, retrato que muda de escala/posição e texto que aparece mais tarde.
- Faixas: tipografia em sentidos opostos, controlada pela passagem da seção.
- Propósito: uma única placa de vidro acompanha top e altura reais das linhas.
- Encerramento: arco cresce atrás do retrato transparente e da assinatura.

O cabeçalho tem marca central, entrada suave, brilho no CTA e progresso de leitura. No celular, o botão do cabeçalho usa o símbolo de WhatsApp e mantém nome acessível; o CTA fixo aparece depois da abertura e sai antes do encerramento.

## Runtime e adaptação

Implementação nativa, sem dependências de produção: listener passivo, um requestAnimationFrame, medidas em lote, ResizeObserver e recálculo após fontes/imagens. Progresso local e reversível em cada cena; fases mudam apenas quando o índice muda. Observers e listeners são liberados ao sair da página.

A pinagem depende de largura, altura e conteúdo medido. Celulares e telas baixas mantêm cartões e apresentação no fluxo; a cena de propósito pode fixar em celulares altos quando as linhas cabem. Sem JavaScript, todo o conteúdo permanece legível e os links funcionam. Movimento reduzido remove pinagem, distâncias artificiais e texto oculto. O controle no rodapé respeita a preferência do sistema.

## Verificação

Conferidos abertura, cartões e propósito no começo/meio/fim e na volta da rolagem; apresentação circular, galeria por botões/teclado, encerramento, links, imagens e modo reduzido. Layouts de 1440×900, 390×844, 320×640 e 993×528 revisados. A placa mede linhas de alturas diferentes sem índice multiplicado por altura fixa.

Credenciais e canais confirmados; sem promessas de cura, avaliações inventadas ou alegações de conversão medida.
