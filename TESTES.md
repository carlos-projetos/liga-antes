# Liga Antes — testes e evidências

## Estado em 01/01/2027

Sem corpus versionado reproduzível e sem teste real registrado com idosos/famílias. Corpus adversário pequeno dos especialistas demonstrou falso-verde em golpe bem escrito. Portanto eficácia acima de 8 não pode ser afirmada.

## Plano obrigatório

1. Corpus versionado mínimo de 180 casos, comando único, matriz de confusão por resultado.
2. Unidade/borda: vazio não conta verificação; repetir análise não infla contador; duplo toque não pula pergunta; cópias do HTML idênticas por hash; URLs válidas; nenhum envio de rede com texto colado.
3. Acessibilidade: teclado/leitor de tela no fluxo principal, zoom 200% sem rolagem horizontal, movimento reduzido, voz e aviso quando voz indisponível.
4. Aparelhos: Android barato, Android comum e iPhone; navegador comum e embutido do WhatsApp; rede lenta; colar/compartilhar/copiar.
5. Teste real acompanhado: 12–15 pessoas 60+, faixas 60–69/70–79/80+, baixa escolaridade/visão/tremor incluídos quando possível, aparelho da própria pessoa, mensagens fictícias, sem Pix/senha/dado real, consentimento simples e parada se houver angústia.
6. Tarefas sem ajuda primeiro: abrir link, combinar pacto, verificar mensagem simulada, explicar resultado com as próprias palavras, achar “Caí no golpe”, ouvir/parar voz.
7. Seguimento 7 e 30 dias por relato: combinou palavra fora do grupo? salvou atalho? parou antes de pagar? Registrar n, data, critério e resultado fraco também.
8. Reteste com grupo novo separado após correção.

## Critérios gate 8

Corpus aprovado; zero falso-neutro em golpe crítico; legítima em vermelho dentro do limite do DETECTOR.md; pelo menos 85% de sucesso sem ajuda nas tarefas centrais; pelo menos 90% entendem que “sem sinal” não garante segurança; publicação conferida ao vivo com link e evidência.

## Registro de cada rodada

Data, versão/hash, corpus n/versão, matriz, aparelhos/navegadores, perfil resumido sem identificar ninguém, sucesso por tarefa, onde travaram, defeitos por severidade, correções e reteste.

## Rodada piloto 01/01/2027

Corpus de regressão versionado `corpus-detector.js`: 136 golpes fictícios únicos + 60 legítimas únicas (padrões de fontes oficiais; não são mensagens reais de vítimas). Matriz: golpes R127/Y9/N0; legítimas R0/Y2/N58. Script falha (exit 1) se golpe cair neutro ou legítima vermelha. Teste com idosos: depois do piloto publicado, acompanhado, com reteste em grupo separado.

## Rodada da noite — 01/01/2027
Comandos: `node corpus-detector.js` e `node holdout-detector.js` (exit 1 se golpe inequívoco cair neutro acima do limite ou legítima dura cair vermelha). Corpus fictício: 168 golpes R158/Y10/N0; 71 legítimas R0/Y4/N67. Holdout não visto: 61 golpes R58/Y3/N0; 30 legítimas R0/Y7/N23 (amarelo em pedido familiar de Pix é cautela, não bloqueio). Confirmações com conjuntos novos (40/20) dentro do critério. Limite honesto: paráfrase nova ainda pode escapar do detector de regras — por isso o resultado neutro nunca garante segurança e o pacto familiar é o centro. Teste real com idosos/famílias é depois do piloto publicado, acompanhado, com reteste em grupo separado.
