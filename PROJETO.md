# Liga Antes — documento do projeto

**Antes do Pix, liga pra família.**
Aplicativo social gratuito anti-golpe. Sem cadastro, sem coleta de dados, sem cobrança.
Autor: Carlos Eduardo Azevedo Rodrigues, Nova Andradina – MS. Nome discreto na página (Sobre / Quem fez).
Links oficiais: https://liga-antes-app.netlify.app · https://carlos-projetos.github.io/liga-antes/liga-antes-publico.html
Atualizado em 01/01/2027.

## Problema

Golpes por mensagem (falso parente, falso advogado, falso prêmio, falsa central,
empréstimo falso) atingem principalmente idosos e famílias, inclusive em Nova
Andradina e região, com casos noticiados pela imprensa local. A decisão de pagar
acontece em minutos, sob pressa e medo — é nesse minuto que o Liga Antes atua.

## Diferencial

Já existe aplicativo comercial de segurança; ele protege quem pode pagar, tem
celular novo e sabe usar. O Liga Antes é a parte social: grátis, sem cadastro,
letra gigante, voz que lê a página, feito para quem recebe a mensagem e precisa
decidir rápido. Não é curso nem antivírus: é uma ligação antes do Pix — conferir
com a família, com palavra combinada, e ver os golpes reais da semana na região.
O nome não leva cidade de propósito: replica para qualquer cidade trocando só a
lista de golpes da semana.

## Como funciona

1. **Recebi isso. É golpe?** — colar a mensagem (opcional) gera uma **análise
   local real**: regras de palavras rodam só no aparelho (dinheiro/pressa, senha
   ou código, link, prêmio/taxa, troca de número, segredo, medo/processo,
   instalar aplicativo, dado pessoal/crédito fácil), listam os sinais
   encontrados e orientam ligar pelo número já conhecido. O texto não é enviado
   a servidor nenhum, não fica guardado e some ao apagar/fechar. Depois, 7
   perguntas simples completam a verificação. Nenhum resultado garante que uma
   mensagem é segura — está escrito na tela.
2. **Golpes da semana** — notícias reais com resumo próprio, fonte nomeada, data
   e link. **Fonte local primeiro**: Jornal da Nova (Nova Andradina), depois
   regional/MS, depois Brasil. Sem notícia local nova confirmada, o item antigo
   mantém a data visível; nada é reembalado como novo.
3. **Avisar minha família** — texto pronto para WhatsApp/compartilhar/copiar,
   com combinação de palavra secreta para pedidos de dinheiro.
4. **Caí no golpe** — passos imediatos: banco pelo canal já conhecido, contestação
   Pix/MED, guardar provas, boletim de ocorrência (Delegacia Virtual de MS),
   avisar a família. Com fonte (Polícia Civil de MS, Banco Central).
5. **Biblioteca de golpes** — 9 golpes com frase típica, sinal de alerta, o que
   fazer e fonte (Glossário de Fraudes MJ/Febraban, Polícia Civil de MS, Banco
   Central, entre outras).

## Acessibilidade

Letra e botões grandes, alto contraste, voz (leitura da página em pt-BR),
navegação por teclado com foco visível, foco levado ao título ao trocar de tela,
resultado anunciado a leitor de tela (`aria-live`), rótulos sem depender de
emoji e respeito a "reduzir movimento". Não há janela de Libras com intérprete
humano nesta página — e isso não é prometido.

## Métrica de efeito (honesta)

**Linha de base em 01/01/2027: nenhuma medição de efeito publicada.** Nenhum
número de "golpes evitados" é afirmado sem prova. Plano de medição sem coletar
dado de ninguém:

- **Processo:** atualização semanal com fonte local primeiro; item sem fonte
  nova não entra. Registro das atualizações no histórico do repositório.
- **Uso local:** contador de verificações concluídas guardado só no aparelho da
  pessoa (localStorage), exibido na tela Sobre; nenhum dado sai do aparelho.
- **Família:** em teste acompanhado com idosos/famílias da cidade, contar
  quantas combinam a palavra secreta e quantas relatam ter parado antes de
  pagar — contagem manual, por relato, com data e tamanho da amostra escritos.
- **Cidade:** acompanhar os casos locais noticiados (Jornal da Nova primeiro)
  mês a mês como contexto, sem atribuir variação ao Liga Antes sem desenho de
  avaliação que sustente a atribuição.
- **Meta inicial de avaliação (90 dias):** pelo menos 1 teste acompanhado
  registrado (quantas pessoas, o que entenderam, onde travaram) e a lista de
  golpes atualizada com fonte local em todas as semanas do período. Resultado
  publicado neste documento, inclusive se for fraco.

## Limites

- Análise por regras de palavras: ajuda a enxergar sinais, não detecta tudo e
  pode sinalizar mensagem legítima. A decisão final é ligar e confirmar.
- Notícias dependem das fontes citadas; resumo próprio não substitui a matéria.
- Sem servidor e sem cadastro: não há como avisar a pessoa de golpe novo sem
  ela abrir a página. Compartilhamento pela família é o canal de distribuição.
- Página educativa; não substitui banco, polícia nem advogado.

## Replicação

Arquivo HTML único, sem dependências de servidor. Para outra cidade: trocar a
lista `WEEK_LOCAL` (fonte local daquela cidade primeiro), manter análise local,
biblioteca e texto da família, e registrar a autoria original.
