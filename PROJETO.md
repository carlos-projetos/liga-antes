# Liga Antes — documento do projeto

**Antes do Pix, liga pra família.**
Aplicativo social gratuito anti-golpe. Sem cadastro, sem envio da mensagem colada a servidor, sem cobrança.
Autor: Carlos Eduardo Azevedo Rodrigues, Nova Andradina – MS. Nome discreto na página (Sobre / Quem fez).
Link oficial único (decisão do autor, 01/01/2027): https://carlos-projetos.github.io/liga-antes/ — só no GitHub. Netlify divergente não é link oficial, não divulgar.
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
   a servidor nenhum, não fica guardado e some ao apagar/fechar. Depois, 10
   perguntas simples completam a verificação. Nenhum resultado garante que uma
   mensagem é segura — está escrito na tela.
2. **Golpes da semana** — casos selecionados, com resumo próprio, fonte
   nomeada, data e link. Sem caso novo confirmado, o item antigo mantém a
   data visível; nada é reembalado como novo. A busca é processo editorial
   interno da equipe (regra abaixo), não instrução pública ao usuário.
3. **Avisar minha família** — texto pronto para WhatsApp/compartilhar/copiar,
   com combinação de palavra secreta para pedidos de dinheiro.
4. **Caí no golpe** — passos imediatos: banco pelo canal já conhecido, contestação
   Pix/MED, guardar provas, boletim de ocorrência (Delegacia Virtual de MS),
   avisar a família. Com fonte (Polícia Civil de MS, Banco Central).
5. **Biblioteca de golpes** — 9 golpes com frase típica, sinal de alerta, o que
   fazer e fonte (Glossário de Fraudes MJ/Febraban, Polícia Civil de MS, Banco
   Central, entre outras).

## Busca interna de notícias — regra editorial, não instrução pública

Correção do autor em 01/01/2027: a página e os textos públicos **não** mandam
o usuário olhar primeiro os jornais da região, não prometem hierarquia entre
jornais e não expõem Carlos aos vários jornais. Internamente, a equipe busca
casos do tema em **fontes seguras e checadas** da região/MS e fontes
oficiais quando cabíveis. A lista interna de sites consultados fica na rotina
editorial da equipe, fora do texto público. Ao público vai só o caso
selecionado, com resumo próprio, fonte nomeada, data, cidade e link da
matéria usada. Citar a fonte de um item específico é transparência do caso,
não promessa de prioridade editorial nem lista pública de jornais.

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

- **Processo:** atualização semanal a partir da busca interna em fontes
  confiáveis; item sem fonte
  nova não entra. Registro das atualizações no histórico do repositório.
- **Uso local:** contador de verificações concluídas guardado só no aparelho da
  pessoa (localStorage), exibido na tela Sobre; nenhum dado sai do aparelho.
- **Família:** em teste acompanhado com idosos/famílias da cidade, contar
  quantas combinam a palavra secreta e quantas relatam ter parado antes de
  pagar — contagem manual, por relato, com data e tamanho da amostra escritos.
- **Cidade:** acompanhar os casos locais noticiados nas fontes internas
  confiáveis mês a mês como contexto, sem atribuir variação ao Liga Antes sem desenho de
  avaliação que sustente a atribuição.
- **Meta inicial de avaliação (90 dias):** pelo menos 1 teste acompanhado
  registrado (quantas pessoas, o que entenderam, onde travaram) e a lista de
  golpes atualizada com casos confirmados em todas as semanas do período. Resultado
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
lista `WEEK_LOCAL` com casos confirmados nas fontes confiáveis definidas
internamente para aquela cidade/região, manter análise local,
biblioteca e texto da família, e registrar a autoria original.

## Revisão dos 10 especialistas — 01/01/2027

Veredito: piloto acompanhado, não produto pronto para divulgação ampla. Correções de centro aplicadas: pacto familiar primeiro; fim do verde; detector com regras duras/normalização/corpus; texto da família com link canônico e segredo fora do grupo; link único sincronizado; retirar item vencido; sustentar ou retirar afirmações sem dado oficial de 2+ anos; acessibilidade do questionário; teste real com idosos/famílias depois do piloto.

Documentos novos: GOVERNANCA.md, DETECTOR.md, TESTES.md, LINGUAGEM.md, REPLICAR.md e CHANGELOG.md. Público-alvo em dois papéis: idoso/família que decide sob pressa e familiar adulto que instala, combina o pacto e distribui.

## Natureza social e escala (01/01/2027)

O Liga Antes **não é monetizado**: sem propaganda, sem anúncio, sem venda, sem Pix de apoio e sem interesse em remuneração. É projeto social gratuito para a sociedade, legado de Carlos Eduardo Azevedo Rodrigues para ajudar a combater esse crime.

Piloto em Nova Andradina – MS, desenhado escalável por cidade/região: o centro (pacto familiar, perguntas, detector local, biblioteca, emergência) não muda; cada lugar troca só a lista de golpes recentes, de fontes seguras e checadas. Pode abrir para a região, para o estado e, quem sabe, para o país, sem perder o piloto local. Estudo de padrões públicos em `ESTUDO-ENGENHARIA-REVERSA.md`.

## Piloto publicado (01/01/2027)

Publicado como piloto local por decisão do autor. Sem corpus público real brasileiro reutilizável localizado com licença clara e sem risco de dados pessoais; por isso o detector usa casos fictícios de regressão baseados em padrões de fontes primárias (Febraban, Polícia Civil de MS, Banco Central, glossário MJ/Febraban), sem afirmar acurácia real. Notícias expiram sozinhas em 30 dias. Treino fictício, offline/PWA e acessibilidade reforçados. Teste com idosos depois do piloto, acompanhado.

Rodada da noite de 01/01/2027: as 10 perguntas cobrem também autorizar operação no aplicativo do banco, emprestar conta/cartão/nome e comprovante falso; voz por seção e por item; letra maior em três tamanhos; texto colado apagado ao sair da tela; 190 no topo da emergência e pós-golpe completo; fontes primárias sem login nas orientações. Holdout de paráfrases não vistas dentro do critério (neutro até 5%, zero vermelho em legítima familiar dura); corpus fictício não prova eficácia real e o teste com pessoas é etapa do piloto, acompanhado.
