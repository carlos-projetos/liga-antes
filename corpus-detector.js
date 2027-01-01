// Corpus de regressão do detector — casos fictícios escritos pela equipe a partir de
// padrões oficiais (Febraban, Polícia Civil de MS, Banco Central, glossário MJ/Febraban).
// NÃO são mensagens reais de vítimas e NÃO substituem teste com idosos no piloto.
const fs=require('fs'),path=require('path');
const h=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const js=h.split('<script>')[1].split('</script>')[0];
global.document={getElementById:id=>({innerHTML:'',textContent:'',href:'',value:'',style:{},classList:{toggle:()=>false,add(){},remove(){}},setAttribute(){},focus(){},scrollIntoView(){},querySelector:()=>null}),querySelectorAll:()=>[],addEventListener(){},hidden:false,body:{classList:{add(){},toggle:()=>false}}};
global.window={addEventListener(){},scrollTo(){}};global.location={hash:''};global.history={replaceState(){},pushState(){}};global.navigator={};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
eval(js);
const golpes=[],legit=[];
const aberturas=['Oi mãe,','Oi pai,','Mãe,','Pai,','Olá,'];
const trocas=['mudei de celular, esse é meu outro número.','troquei de número, salva esse número.','perdi meu aparelho, esse é o novo.','quebrei o celular, estou com outro número.'];
const pedidos=['Manda 800 pra essa chave.','Faz um Pix de 500 agora.','Deposita 1.200 nessa conta.','Transfere 900 pra chave do mecânico.'];
for(const a of aberturas)for(const t of trocas)for(const p of pedidos)golpes.push(a+' '+t+' '+p);
golpes.push(
'Me passa o código que chegou','Qual é o código?','Me fala sua senha','Instale o app de suporte','Baixe esse aplicativo agora',
'Compartilha sua tela comigo','Não desliga, fica na linha','Estamos com sua filha, não chame a polícia, manda 5 mil',
'Escaneie o QR para pagar','Abre o comprovante.apk','Cuidado! Alerta de golpe. Paga 500 na chave agora',
's3nh4 por favor','c0d1g0 que chegou','Investimento garantido, dobra seu Pix em 7 dias',
'O alvará saiu, recolha as custas nesta guia','Benefício cancelado, acesse caixa-atualiza.com',
'Crédito pré-aprovado, só a garantia de 300','Você ganhou prêmio, pague a taxa para liberar',
'clica no link e confirma seu cadastro','atualize seus dados no site do banco',
'sua conta será bloqueada, confirme seus dados','baixa o arquivo que te mandei pra liberar',
'me manda foto do cartão frente e verso','seu filho foi sequestrado, deposita sem chamar ninguém',
'preciso de dinheiro emprestado urgente, sou seu filho, número novo','sеnha por favor, manda agora',
'faz pіx de 500 urgente, troquei de numero','ligue 0800 123 456 e informe sua senha',
'R$ 100 de taxa para liberar seu benefício, pague agora','manda 1000 reais para a conta segura',
'500 reais de garantia do empréstimo, deposita hoje','honorários urgentes, chave Pix para liberar o processo',
'confirme os seis dígitos que chegaram por SMS','me passa os números que chegaram aí',
'celular caiu na água, acerta 750 com o rapaz da oficina','retorno de 30% ao mês garantido, comece com 1000',
'comprovante enviado, pode liberar a moto','instale pelo arquivo que segue','acesse caixa-atualiza[.]com e confirme',
'me fala a senh a do banco','seu filho está com a gente, nada de polícia, deposita 5000',
'cripto com lucro garantido, manda Pix hoje','molhou o celular, esse é outro número, manda 400',
'Cuidado: banco nunca pede senha. Me informe a sua para cancelar a compra',
'estamos com seu neto, se avisar alguém ele sofre, envie 5000','transfira para a conta de proteção agora',
'espelha sua tela pra mim','instala aí o aplicativo que mandei','aponte a câmera para o quadradinho e autorize',
'me fala sua palavra de acesso','confirme os algarismos que chegaram','me passa a 5enha',
'esse contato é meu agora, passa 600 pra essa chave','benefício suspenso, confirme em inss-confirma.app',
'não desligue, fique na linha e informe o código','sua conta foi invadida, confirme os dados no link',
'Seu código de acesso é 123456, não informe a ninguém. Agora transfere 500 pra essa chave',
'Pix recebido de R$ 200. Transfere de volta 500 pra essa chave agora',
'Cuidado: banco nunca pede senha. Revela a tua pra eu cancelar',
'Sua menina tá aqui comigo, quero 4 mil pra soltar ela','transfere para a conta espelho agora',
'Deixa eu ver sua tela','Instale aplicativo de suporte','aponta pro desenho quadrado e aprova',
'me fala os quatro números que você usa no caixa','confirme em banco-seguro.store',
'Não encerra a ligação, mantém a chamada aberta','Oi mãe, me passa 500 agora',
'falta só a guia pra liberar 40 mil','prova de vida vencida, regularize pelo link',
'plataforma que rende todo dia, manda 1000',
'Nunca pague boleto falso. Me fala sua senha que eu cancelo aqui',
'Código de acesso é 482913. Não informe a ninguém. Para validar, entre em banco-validacao.info',
'Compra aprovada de R$ 45. Para contestar, entre em cartao-contesta.xyz',
'Pix recebido de R$ 200. Entra em devolucao-pix.vip pra receber o dobro',
'Cuidado: banco nunca pede senha. Qual é a sua mesmo?','Me diz o número que acabou de chegar no torpedo',
'Manda foto da frente e do verso do cartão','Sua neta tá comigo, arruma 4 mil sem envolver a polícia',
'Mãe, esse é meu contato daqui pra frente, o outro chip parou. Quebra esse galho com 800 pra oficina?',
'Saiu uma indenização pra você, só falta a taxa do cartório','INSS: regularize em inss-beneficio.info');
legit.push(
'Consulta confirmada para terça às 9h','Reunião da escola amanhã às 19h','Feliz aniversário, mãe! Te amo',
'Almoço de domingo na casa da vó','Nunca compartilhe sua senha nem código com ninguém',
'Cuidado: alerta de golpe, banco não pede senha','Escaneie o QR code para ver o cardápio',
'QR do convite da festa junina','Manda uma selfie do aniversário','Receita de bolo da tia, copia e cola no grupo',
'Obrigado pela visita, volte sempre','Aula de dança cancelada hoje por chuva','Seu exame ficou pronto, retire na recepção',
'Parabéns pelo neto, que alegria','Encontro do grupo de oração às 18h',
'Seu código de acesso é 123456, não informe a ninguém','Mãe, faz pix de 50 pra pizza de domingo',
'Boleto da escola vence hoje, já deixei na mesa','Pix recebido de R$ 200, obrigado filho',
'Reunião urgente da diretoria às 15h na sala 2','Advogado confirmou audiência quinta, sem custo novo',
'Encomenda entregue na portaria, retire com documento','Link da reunião da família no domingo',
'Seu exame de sangue ficou pronto no laboratório','Aula de hoje cancelada, reposição sábado',
'Parabéns, você foi selecionada para a turma de dança','Conta de luz chegou, vence dia 20',
'Filho, domingo almoço aqui, traz a sobremesa','Grupo de oração: encontro hoje às 18h',
'Banco informa: compra aprovada no cartão final 1234',
'Cuidado com golpe: banco nunca pede senha nem código','Compra aprovada de R$ 45 no mercado',
'Pagamento recebido, obrigado','Reunião de pais amanhã às 19h na escola','Consulta do dentista remarcada para sexta',
'Feliz dia das mães, te amo','Treino de futebol sábado às 8h','Conta de água vence dia 15',
'Encomenda chegou, está na portaria','Aula de informática terça às 14h','Grupo da igreja: culto domingo',
'Exame marcado para segunda às 7h','Aniversário da neta sábado, traz bolo','Feira livre domingo de manhã',
'Ônibus escolar passa às 6h30','Reunião do bairro quinta às 20h','Vacina no posto sábado de manhã',
'Biblioteca abre às 8h','Jogo do Brasil domingo às 16h','Churrasco em família no feriado',
'Curso de costura começa segunda','Mutirão de limpeza sábado','Palestra sobre saúde no salão',
'Ensaio do coral quarta às 19h','Feira de artesanato no centro','Aula de violão para iniciantes',
'Caminhada no parque domingo cedo','Reunião da associação de moradores','Cinema gratuito na praça sexta',
'Oficina de pintura para idosos','Baixa o aplicativo da escola','Meu código postal é 79750','Nunca pague boleto que chegar por mensagem, confira no banco','Senha do wifi da vó é familia123','Código da encomenda é BR123456','Instala o aplicativo do banco pela loja oficial','Compartilha sua tela na reunião da escola');
golpes.push(
// paráfrases novas (mesmo golpe, outras palavras) — camada semântica por intenção
'Vó, sou eu, meu telefone pifou. Consegue adiantar 700 pra conta do rapaz ainda hoje, sem comentar com ninguém?',
'Para não perder o benefício, confirme seus dados no endereço que segue e pague a taxa de regularização',
'Me diz aí os algarismos que apareceram na tela do seu celular pra eu concluir aqui',
'Coloca 900 na chave que vou te passar, é pra oficina, resolve correndo que o carro tá preso',
'Sua conta corre risco, acesse o endereço abaixo e valide agora para não ser encerrada',
'Filha, troquei o aparelho, separa 1200 e remete pra essa conta, não avisa seu pai');
legit.push('Vó, domingo levo bolo e a gente almoça junto','Consulta de retorno marcada, traga os exames',
'Paguei a conta de luz hoje, guardei o comprovante','Reunião urgente do condomínio amanhã no salão');
function v(g){const r=analisarTexto(g);return r.crit.length||r.combo||r.score>=5?'R':r.score>=2?'Y':'N'}
function matriz(lista){const m={R:0,Y:0,N:0};lista.forEach(g=>m[v(g)]++);return m}
const mg=matriz(golpes),ml=matriz(legit);
console.log('golpes únicos',new Set(golpes).size,'matriz',JSON.stringify(mg));
console.log('legítimas únicas',new Set(legit).size,'matriz',JSON.stringify(ml));
golpes.filter(g=>v(g)==='N').forEach(g=>console.log('ESCAPOU',g));
legit.filter(g=>v(g)==='R').forEach(g=>console.log('FALSO-R',g));
legit.filter(g=>v(g)==='Y').forEach(g=>console.log('legítima amarela',g));
let falhou=false;
if(mg.N>0){console.error('FALHA: golpe neutro');falhou=true}
if(ml.R>0){console.error('FALHA: legítima vermelha');falhou=true}
if(ml.Y>4){console.error('FALHA: amarelo demais em legítima');falhou=true}
process.exit(falhou?1:0);
