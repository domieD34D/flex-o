const texto = document.getElementById("texto");

function escolha(opcao){

if(opcao=="sim"){

texto.innerHTML=`

<div class="fade">

<h2>Você escolheu confiar.</h2>

<p>

Confiar na Inteligência Artificial significa acreditar que a tecnologia
pode ajudar a humanidade a resolver problemas difíceis.

</p>

<p>

Mas se uma IA cometer um erro grave...
quem deve ser responsabilizado?

</p>

<button onclick="segundaPergunta('sim')">
A empresa
</button>

<button onclick="segundaPergunta('nao')">
A própria IA
</button>

<button onclick="segundaPergunta('todos')">
Todos os envolvidos
</button>

</div>

`;

}

if(opcao=="nao"){

texto.innerHTML=`

<div class="fade">

<h2>Você decidiu não confiar.</h2>

<p>

Talvez você acredite que máquinas nunca entenderão valores humanos
como empatia, amor e justiça.

</p>

<p>

Mesmo assim, você aceitaria uma IA capaz de salvar milhões de vidas?

</p>

<button onclick="segundaPergunta('sim')">
Sim
</button>

<button onclick="segundaPergunta('nao')">
Não
</button>

<button onclick="segundaPergunta('todos')">
Depende
</button>

</div>

`;

}

if(opcao=="talvez"){

texto.innerHTML=`

<div class="fade">

<h2>Você respondeu "Depende".</h2>

<p>

Essa talvez seja a resposta mais comum.

</p>

<p>

A Inteligência Artificial não é boa nem má por si só.

Tudo depende de quem a cria,
como ela é utilizada
e quais limites são impostos.

</p>

<button onclick="segundaPergunta('todos')">
Continuar
</button>

</div>

`;

}

}

function segundaPergunta(resposta){

let mensagem="";

switch(resposta){

case "sim":

mensagem=`

<h2>Reflexão Final</h2>

<p>

Sua resposta demonstra esperança na tecnologia.

Talvez o futuro dependa de pessoas capazes
de desenvolver Inteligências Artificiais
com responsabilidade, transparência e ética.

</p>

`;

break;

case "nao":

mensagem=`

<h2>Reflexão Final</h2>

<p>

Você acredita que algumas decisões nunca
deveriam ser entregues completamente às máquinas.

Mesmo a tecnologia mais avançada
precisa da consciência humana.

</p>

`;

break;

default:

mensagem=`

<h2>Reflexão Final</h2>

<p>

Você percebe que o debate é complexo.

A Inteligência Artificial pode ser uma das maiores
invenções da humanidade ou um enorme desafio.

O futuro dependerá das escolhas que fazemos hoje.

</p>

`;

}

texto.innerHTML=`

<div class="fade">

${mensagem}

<br>

<h3>Escreva em uma palavra o que a IA representa para você:</h3>

<input id="opiniao">

<br>

<button onclick="finalizar()">

Ver reflexão personalizada

</button>

</div>

`;

}

function finalizar(){

let palavra=document.getElementById("opiniao").value.toLowerCase();

let resposta="";

if(palavra.includes("futuro")){

resposta="Você vê a IA como uma porta para novas possibilidades. O desafio será equilibrar inovação e responsabilidade.";

}

else if(palavra.includes("medo")){

resposta="O medo é compreensível. Grandes tecnologias sempre provocaram dúvidas antes de serem amplamente compreendidas.";

}

else if(palavra.includes("esperança")){

resposta="A esperança pode inspirar avanços incríveis, desde que venha acompanhada de ética e pensamento crítico.";

}

else if(palavra.includes("ajuda")){

resposta="Você enxerga a IA como uma ferramenta para apoiar pessoas. Esse talvez seja um dos seus usos mais valiosos.";

}

else{

resposta=`Sua resposta foi "${palavra}". Cada pessoa enxerga a Inteligência Artificial de uma maneira diferente. Não existe uma única resposta correta. O importante é refletir sobre como essa tecnologia deve servir à sociedade.`;

}

texto.innerHTML=`

<div class="fade">

<h2>🌎 Reflexão Personalizada</h2>

<p>${resposta}</p>

<br>

<button onclick="location.reload()">

Recomeçar

</button>

</div>

`;

}