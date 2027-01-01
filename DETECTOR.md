# Liga Antes — detector: desenho, limites e aceite

## Objetivo e não-objetivo

Ajudar a enxergar sinais de golpe numa mensagem colada, rodando só no aparelho. **Não garante que mensagem é segura.** Golpe por áudio, foto, QR em imagem, remetente falso ou texto bem escrito pode escapar. A decisão segura continua: parar e ligar pelo número já conhecido, confirmando com a família.

## Defeito bloqueante encontrado em 01/01/2027

O detector atual (10 regras de palavras) devolve verde/zero sinais em golpes reais: número novo/mudei de celular, código que chegou por SMS, QR Code, link sem http, valor em reais, benefício/cartão, “não desliga”, instalar app de suporte, compartilhar tela. Sinal crítico sozinho (senha/código) fica só amarelo. **Não apresentar como barreira pronta até corrigir e retestar.**

## Desenho exigido para corrigir

1. Eliminar verde da análise e do questionário todo-NÃO. Sem sinal = resultado neutro.
2. Regras duras: pedir senha/código/token, QR/copia-e-cola para pagar/autorizar, compartilhar tela, instalar suporte/.apk = alerta alto mesmo sozinho.
3. Combos de alto risco: número novo + dinheiro/segredo; link nu + banco/Correios/gov ou desbloquear/confirmar dados; prêmio/valor a receber + taxa/link/dados.
4. Peso por sinal: palavra fraca (hoje, prazo) não soma até vermelho sozinha.
5. Somar análise do texto + 10 perguntas num resultado final único; não parar em semáforo intermediário.
6. Normalização antes das regras: minúsculas, sem acento, sem caracteres invisíveis, desfazer “p1x”, letras espaçadas/repetidas.
7. Cobertura: número novo, código/SMS, QR, domínio nu, R$/reais/chave, não ligue/não desligue, benefício/encomenda, dados do cartão/documento/selfie.
8. Guarda de negação: alerta legítimo “nunca compartilhe sua senha” não pontua como pedido de senha.
9. Perguntas com “Não sei”; não sei gera cautela, nunca tranquilidade.

## Corpus e aceite

Arquivo versionado com pelo menos 180 casos: golpes clássicos e com evasão, legítimas difíceis, bordas e negações. Cada caso: texto anonimizado, rótulo, categoria, resultado mínimo esperado e origem. Aceite: zero neutro/verde em golpe crítico; pelo menos 95% dos golpes em amarelo/vermelho; legítima em vermelho zero ou no máximo 5% conforme corpus final aprovado pelo auditor. Todo defeito novo vira caso antes da correção.

## Privacidade verificável

Sem fetch/XHR/analytics/cookie de terceiro no arquivo atual. Texto colado só em memória; contador local inteiro em localStorage. Antes de colar, apagar senha, código, CPF, chave Pix e endereço. Teclado e área de transferência do celular podem guardar o que foi colado — a página não controla isso e deve dizer.

## Correção aplicada localmente em 01/01/2027 (piloto publicado)

Sem verde (neutro cinza), crítico sozinho = vermelho, combos de alto risco, normalização (p1x/c0digo/espaçado), entidades (valor, domínio nu, .apk, QR), guarda de texto educativo, perguntas com NÃO SEI e crítico SIM = vermelho. Corpus adversarial da equipe: 14 golpes testados saíram vermelho/amarelo forte após ajuste de combos, legítimas neutras. Falta corpus versionado de 180 casos e teste com idosos no aparelho para declarar pronto.

## Correção piloto 01/01/2027

Normalização preserva dígitos (valor/0800 disparam), mapa de homóglifos, críticos de sequestro/foto de cartão/arquivo, sinais de link/cadastro/conta bloqueada, supressão de OTP legítimo e amarelo só com score ≥2. Corpus com matriz e falha automática. Limite honesto: corpus fictício de regressão não prova eficácia real; teste com idosos é etapa do piloto publicado.

## Paráfrase (01/01/2027)
Camada semântica por intenção: quem pede + o quê + pressa/segredo/identidade/autoridade, sem frase exata, zero download, offline, mensagem não sai do aparelho. Embeddings multilingues gratuitos existem (paraphrase-multilingual-MiniLM Apache-2.0; multilingual-e5-small MIT, via Transformers.js Apache-2.0), mas ~50–135 MB no primeiro download: pesados para o piloto com idosos; evolução opcional futura, só com consentimento e cache.

## Rodada da noite — 01/01/2027
Intenções críticas novas: autorizar/aprovar operação no aplicativo do banco; emprestar conta, cartão ou nome para receber e repassar (laranja), inclusive disfarçado; comprovante/print pedindo entregar ou liberar antes de o dinheiro cair; credencial pedida com outras palavras; mover saldo para conta indicada; mandar não procurar polícia nem família. Sinais novos: link sem domínio ("pelo link", "endereço abaixo"), ameaça institucional (protesto, CPF bloqueado, encomenda retida, benefício suspenso) e aparelho quebrado falando de outro. Guardas: aviso educativo legítimo ("banco nunca pede", OTP com "nunca informe") não pontua; "hoje" sozinho não fecha combo vermelho.

Matrizes desta rodada (casos fictícios de regressão, não acurácia real): corpus 168 golpes R158/Y10/N0 e 71 legítimas R0/Y4/N67; holdout de paráfrases não vistas 61 golpes R58/Y3/N0 (neutro 0%) e 30 legítimas duras R0. Confirmações fiscais com conjuntos novos de 40 golpes/20 legítimas ficaram dentro do critério (neutro até 5%, zero vermelho em legítima). Holdout usado é queimado: próxima rodada exige conjunto novo.
