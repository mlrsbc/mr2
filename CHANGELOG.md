# Changelog — MR2 (MR Consultoria de Marketplaces)

Versionamento semântico (SemVer): MAJOR.MINOR.PATCH.
A versão vigente também aparece no rodapé do site e na meta `version`.

## [2.0.0] — 2026-12-22

Versão construída a partir da auditoria completa de 22/12/2026
(engenharia, arquitetura, código e design — nota 7,9/10), com todas as
correções P1/P2/P3 aplicáveis aplicadas e validadas em loops de teste.

### Adicionado
- `og:image` própria em SVG (1200×630), Twitter Card, `theme-color` e
  JSON-LD `ProfessionalService` (contato, cidade, LinkedIn).
- Skip link “Ir para o conteúdo” (`#conteudo`) para teclado e leitor
  de tela (WCAG 2.2 — bypass blocks).
- Confirmação de lead em duas camadas no Diagnóstico: tentativa de
  leitura da resposta do recebedor (CORS) com estado “Recebimento
  confirmado” quando o recebedor responde ok; contingência `no-cors`
  com estado honesto “encaminhado” e fila local de pendências
  (`localStorage: mr2-lead-queue`) para conferência.
- Versionamento: `VERSION`, este `CHANGELOG.md`, meta `version`,
  versão no rodapé e `tests/smoke-test.js` (loop mínimo de publicação:
  11 rotas, 3 cálculos de referência, comparativo e quiz).
- CSP por meta (default-src 'self', com exceções mínimas para fontes
  do Google e para o recebedor de leads).
- Rótulo explicativo na faixa do comparativo dos 4 canais.

### Alterado
- Fonte Archivo carregada de forma assíncrona (não bloqueia a
  primeira pintura), com fallback `<noscript>`.
- Todos os botões com `type` explícito; checkbox “Não sei o frete”
  com `aria-label` completo.

### Preservado (regras fechadas)
- Identidade MR: preto #111111, branco, amarelo #F5C400, Archivo.
- Calculadora: Frete sempre visível/editável; Shopee no Programa de
  Frete Grátis só com coparticipação estimada; margem padrão 20%;
  Lucro por venda só em R$; comparativo dos 4 canais em faixa de
  largura total ao marcar “Não sei o frete”; sem `calcFit`.
- Diagnóstico: só nome, e-mail e autorização obrigatórios.
- Motion contido (apple-design): springs, interruptibilidade,
  pointer-down e `prefers-reduced-motion`.

### Limites conhecidos
- Cache do GitHub Pages (`max-age=600`): após publicar, parte dos
  visitantes pode ver a versão anterior por até ~10 minutos. Não é
  configurável no plano atual; a mitigação é conferir o hash servido.
- A confirmação “confirmado” depende de o recebedor (Apps Script)
  responder de forma legível; sem isso, o site mostra “encaminhado”
  e registra a pendência na fila local — nunca promete entrega.

## [1.x] — até 2026-12-22
Linha anterior sem versionamento formal: site oficial identificado,
calculadora corrigida (remoção do `calcFit`), motion apple-design,
efeitos sutis nos blocos, botões amarelos interativos, comparativo em
faixa de largura total, margem padrão de 20% e lucro só em R$.
