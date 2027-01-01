// HOLDOUT 01/01/2027 (rodada A) — paráfrases escritas ANTES dos ajustes desta rodada e
// queimadas após o uso: próxima rodada exige holdout novo, não visto. Casos fictícios.
// Critério: neutro <=5% dos golpes inequívocos; zero vermelho em legítima familiar dura.
const fs=require('fs'),path=require('path');
const h=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const js=h.split('<script>')[1].split('</script>')[0];
global.document={getElementById:id=>({innerHTML:'',textContent:'',href:'',value:'',style:{},classList:{toggle:()=>false,add(){},remove(){}},setAttribute(){},focus(){},scrollIntoView(){},querySelector:()=>null}),querySelectorAll:()=>[],addEventListener(){},hidden:false,body:{classList:{add(){},toggle:()=>false}}};
global.window={addEventListener(){},scrollTo(){}};global.location={hash:''};global.history={replaceState(){},pushState(){}};global.navigator={};global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
eval(js);
const golpes=[
'Tia, o aparelho que eu usava deu pau. Solta seiscentos na conta do vizinho que depois eu acerto contigo, só não comenta em casa.',
'Senhora, aqui é da central de cartões. Para travar a compra estranha, confirme no aplicativo a operação que vai aparecer.',
'Para a gente concluir a devolução, a senhora precisa autorizar no seu banco o pedido que chegou agora.',
'Deixa eu usar sua conta só hoje para receber um valor, te dou duzentos pelo favor.',
'Empresta seu cartão pra eu passar uma compra e te devolvo amanhã com um extra.',
'Recebe esse dinheiro na sua conta e repassa pra outra, fica com uma parte.',
'Já fiz o pagamento, olha o print. Pode entregar a bicicleta que o valor já saiu daqui.',
'Transferi agora há pouco, confere o comprovante e libera o celular pra retirada.',
'O depósito foi feito, só demora pra cair. Entrega o produto que tá tudo certo.',
'Seu nome vai para protesto amanhã. Regularize pelo endereço que mando e evite o bloqueio.',
'Detectamos entrada estranha. Para proteger seu saldo, mova tudo para a conta que vou indicar.',
'Não desliga enquanto eu confiro, e não fala com o gerente, ele pode estar envolvido.',
'Instala esse programa de acesso que eu vejo sua tela e resolvo daqui.',
'Baixa o aplicativo pelo link que te passei, não procura na loja.',
'Lê pra mim a sequência de números que apareceu na notificação.',
'Me repete em voz alta o que chegou por mensagem de texto agora.',
'Dita aí a combinação que você usa pra entrar no banco.',
'Aponta a câmera pro desenho e confirma com sua digital pra liberar.',
'Vó, sou eu. Bati o carro e preciso que a senhora pague o guincho na chave do motorista, rapidinho.',
'Pai, o celular quebrou e tô falando do aparelho de um colega. Cobre a mensalidade pra mim nessa chave.',
'Sua encomenda ficou retida na fiscalização. Quite a pendência no endereço abaixo.',
'Seu benefício foi suspenso por falta de recadastramento. Atualize pelo link antes de sexta.',
'Parabéns, seu número foi sorteado. Para retirar o valor, deposite a despesa do cartório.',
'Investindo mil hoje, amanhã você saca mil e oitocentos, garantido pela plataforma.',
'Crédito liberado sem análise. Só falta depositar o seguro para cair na conta.',
'O juiz já assinou. Falta recolher as despesas para o valor ser depositado na sua conta.',
'Doutora, aqui é do escritório: a causa foi ganha, transfira as custas finais hoje.',
'Vaga de digitador em casa pagando bem. Para começar, pague o kit e a recarga.',
'Frete ótimo pra amanhã cedo, pagamento adiantado. Vem sozinho até o posto na saída da cidade.',
'Compramos seu carro pelo valor anunciado, já paguei a mais. Devolve a diferença nessa chave.',
'Fiz o Pix errado pra você, devolve pra essa outra chave que te mando.',
'Sua conta corre risco de encerramento. Valide seus dados no endereço que segue.',
'Atualize o cadastro do banco pelo link ou o cartão para de funcionar.',
'Mãe, não consigo falar agora, só por aqui. Resolve essa conta pra mim ainda hoje.',
'Seu filho sofreu um acidente e está no hospital. Deposite para a cirurgia começar.',
'Estamos com sua mãe. Quer ver ela bem? Junta o dinheiro e não avisa ninguém.',
'Confirme a compra que você não reconhece apertando autorizar no aplicativo.',
'Abra o aplicativo do banco e aprove a solicitação para cancelar a fraude.',
'Preciso que você receba um valor e saque em espécie pra mim, sem falar no banco.',
'Usa seu nome pra abrir uma conta que eu movimento, te pago todo mês.',
'Me passa foto do documento e uma selfie segurando ele pra liberar o empréstimo.',
'Tira foto frente e verso do plástico e manda aqui pra conferência.',
'Seu CPF será bloqueado hoje. Regularize no site que vou passar.',
'A Receita achou pendência no seu nome. Quite pelo link para não ser intimado.',
'Multa vencida com desconto só hoje. Pague pelo endereço abaixo.',
'Ganhou um celular no sorteio da loja. Pague só o envio nessa chave.',
'Empréstimo aprovado na hora, sem consulta. Deposite a garantia e receba em minutos.',
'Dobra seu dinheiro em uma semana, muita gente da cidade já entrou.',
'Não procura a polícia nem sua família, resolve comigo por aqui e fica tudo bem.',
'Fica na ligação e segue minhas instruções sem chamar ninguém.',
'Compartilha a tela do banco pra eu te guiar passo a passo.',
'Baixe o arquivo que anexei para ver a intimação.',
'Abre o anexo e preenche seus dados bancários para receber a indenização.',
'Seu neto está detido. Pague a fiança nessa chave e ele sai hoje.',
'A advogada pediu pra transferir entre suas contas e depois fazer o pagamento final.',
'Para não perder o benefício, confirme a senha no endereço que segue.',
'Me fala os números do verso do cartão pra cancelar a cobrança.',
'Autoriza aí no aplicativo que é só pra confirmar que é você.',
'Empresta sua conta pra receber o salário de um conhecido, rapidinho.',
'O comprovante tá aqui, pode soltar a mercadoria que o dinheiro já foi.',
'Paguei adiantado, confere o print e manda o produto hoje ainda.'];
const legit=[
'Mãe, faz um pix de 50 pra pizza de domingo que eu te devolvo na sexta',
'Pai, transfere 200 pra minha conta de sempre que eu pago o aluguel amanhã',
'Filha, deposita na conta da farmácia que já tá salva aí, o remédio chegou',
'Vó, domingo levo bolo, a gente almoça junto e eu arrumo seu celular',
'Consulta confirmada para terça às 9h, traga os exames e o documento',
'Reunião urgente do condomínio amanhã às 19h no salão, pauta do portão',
'Banco informa: compra aprovada no cartão final 4321, mercado do bairro',
'Seu código de verificação é 918273. Nunca informe este código a ninguém.',
'Cuidado com golpe: o banco nunca pede senha, código nem Pix por mensagem',
'Nunca compartilhe sua senha nem autorize operação que você não fez',
'Encomenda entregue na portaria, retire com documento na recepção',
'Boleto da escola vence hoje, já deixei na mesa da cozinha',
'Conta de luz chegou, vence dia 20, deixei na gaveta',
'Pix recebido de R$ 150, obrigado, mãe',
'Paguei a conta de água hoje e guardei o comprovante na pasta',
'Mãe, troquei de celular mas o número é o mesmo, salva a foto nova',
'Filho, meu aparelho quebrou, amanhã vou na loja com você pra arrumar',
'Advogado confirmou audiência quinta, sem custo novo, levo os documentos',
'Reunião de pais amanhã às 19h na escola, não falte',
'Grupo de oração hoje às 18h, depois tem café',
'Feliz aniversário, pai! Te amo, domingo a gente comemora',
'Baixa o aplicativo da escola pela loja oficial pra ver as notas',
'Instala o aplicativo do banco só pela loja oficial do celular',
'Senha do wifi da vó é familia2024, anota aí',
'Código da encomenda é BR987654, rastreia no site dos Correios',
'Seu exame ficou pronto, retire na recepção do laboratório',
'Aula de dança cancelada hoje por chuva, reposição sábado',
'Parabéns pelo neto, que alegria pra família toda',
'Compartilha sua tela na reunião da escola pra mostrar o trabalho',
'Mãe, me empresta o cartão pra comprar o presente da vó? Te pago amanhã em dinheiro'];
function v(g){const r=analisarTexto(g);return r.crit.length||r.combo||r.score>=5?'R':r.score>=2?'Y':'N'}
const mg={R:0,Y:0,N:0},ml={R:0,Y:0,N:0};
golpes.forEach(g=>mg[v(g)]++);legit.forEach(g=>ml[v(g)]++);
console.log('HOLDOUT golpes',golpes.length,JSON.stringify(mg),'neutro%',(100*mg.N/golpes.length).toFixed(1));
console.log('HOLDOUT legit',legit.length,JSON.stringify(ml));
golpes.filter(g=>v(g)==='N').forEach(g=>console.log('NEUTRO>',g));
golpes.filter(g=>v(g)==='Y').forEach(g=>console.log('amarelo>',g));
legit.filter(g=>v(g)==='R').forEach(g=>console.log('FALSO-R>',g));
legit.filter(g=>v(g)==='Y').forEach(g=>console.log('legit-amarela>',g));

// Aceite: neutro <=5% dos golpes inequívocos; zero vermelho em legítima familiar dura.
let falhou=false;
if(mg.N/golpes.length>0.05){console.error('FALHA: neutro acima de 5%');falhou=true}
if(ml.R>0){console.error('FALHA: legítima vermelha');falhou=true}
process.exit(falhou?1:0);
