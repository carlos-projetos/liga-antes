// Corpus de regressão do detector — casos fictícios escritos pela equipe a partir de
// padrões oficiais (Febraban, Polícia Civil de MS, Banco Central, glossário MJ/Febraban).
// NÃO são mensagens reais de vítimas e NÃO substituem teste com idosos no piloto.
const fs=require('fs'),path=require('path');
const h=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const js=h.split('<script>')[1].split('</script>')[0];
global.document={getElementById:id=>({innerHTML:'',textContent:'',href:'',value:'',style:{},classList:{toggle:()=>false,add(){},remove(){}},setAttribute(){},focus(){},scrollIntoView(){},querySelector:()=>null}),querySelectorAll:()=>[],body:{classList:{add(){},toggle:()=>false}}};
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
'500 reais de garantia do empréstimo, deposita hoje','honorários urgentes, chave Pix para liberar o processo');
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
'Banco informa: compra aprovada no cartão final 1234');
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
