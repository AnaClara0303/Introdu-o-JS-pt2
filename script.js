// Configuração dos versículos
const versiculos = [
  "O amor é paciente, o amor é bondoso.Não inveja, não se vangloria, não se orgulha.Tudo sofre, tudo crê, tudo espera, tudo suporta. - 1 Coríntios 13:4-7",
  "Um novo mandamento lhes dou: que vocês se amem uns aos outros. Assim como eu os amei, vocês devem amar-se uns aos outros. - João 13:34",
  "O Senhor é o meu pastor, nada me faltará. - Salmos 23:1",
  "Tudo posso naquele que me fortalece. - Filipenses 4:13",
  "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito. - João 3:16",
  "A alegria do Senhor é a nossa força. - Neemias 8:10",
  "Seja forte e corajoso! Não se apavore nem desanime, pois o Senhor, seu Deus, estará com você por onde você andar. - Josué 1:9",
  "Porque eu bem sei os planos que tenho para vocês, diz o Senhor; planos de paz e não de mal, para lhes dar um futuro e uma esperança. - Jeremias 29:11",
  "Entrega o teu caminho ao Senhor; confia nele, e ele agirá. - Salmos 37:5",
  "Mas os que esperam no Senhor renovarão as suas forças. - Isaías 40:31"
];

let indiceAtual = 0;
const conteudo = document.getElementById("conteudo");
let animacaoCores = null;

// Função para gerar cor pastel aleatória
function gerarCorPastel() {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue}, 70%, 80%)`;
}

// Função para gerar cor escura aleatória
function gerarCorEscura() {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue}, 70%, 20%)`;
}

// Função para animar o texto
function animarVersiculo(novoTexto) {
  conteudo.classList.add('fade-out');
  
  setTimeout(() => {
    conteudo.textContent = novoTexto;
    conteudo.classList.remove('fade-out');
    conteudo.classList.add('fade-in');
    
    setTimeout(() => {
      conteudo.classList.remove('fade-in');
    }, 500);
  }, 500);
}

function mudarVersiculo() {
  animarVersiculo(versiculos[indiceAtual]);
  indiceAtual = (indiceAtual + 1) % versiculos.length;
}

// Função para iniciar animação de cores
function iniciarAnimacaoCores(modoCor) {
  if (animacaoCores) clearInterval(animacaoCores);
  
  animacaoCores = setInterval(() => {
    const novaCor = modoCor === 'pastel' ? gerarCorPastel() : gerarCorEscura();
    document.body.style.backgroundColor = novaCor;
  }, 3000);
}

// Muda o versículo a cada 5 segundos
mudarVersiculo();
setInterval(mudarVersiculo, 5000);

// Event Listeners
document.getElementById("btnPastel").addEventListener("click", () => {
  iniciarAnimacaoCores('pastel');
});

document.getElementById("btnEscuro").addEventListener("click", () => {
  iniciarAnimacaoCores('escuro');
});

// Botão ainda funciona para mudar manualmente
document.getElementById("btnTexto").addEventListener("click", function() {
  indiceAtual = Math.floor(Math.random() * versiculos.length);
  mudarVersiculo();
});

// Alterar cores
document.getElementById("btnCor").addEventListener("click", function() {
  const corFundo = document.getElementById("corFundo").value;
  const corTexto = document.getElementById("corTexto").value;
  
  document.body.style.backgroundColor = corFundo;
  document.body.style.color = corTexto;
});

// Mensagens motivacionais: clique para mostrar a próxima (ciclar)
const mensagens = [
  "“Você já carregou o peso de dias difíceis antes — e ainda está aqui. Isso é prova de que sua força é maior do que qualquer tempestade.”",

  " “A dor que hoje parece insuportável pode ser o solo onde amanhã florescerá sua sabedoria.”",

  " “Não tenha medo de recomeçar. Você não está voltando ao ponto de partida — está voltando com mais experiência, coragem e clareza.”",

  " “Às vezes, perder é a forma da vida te mostrar que há algo muito maior reservado para você.”",
    " “Cada cicatriz que você carrega é um testemunho silencioso da sua resiliência e capacidade de superação.”",
    " “Nem sempre o silêncio é vazio — às vezes é o lugar onde a alma se encontra com Deus.”",

  "O sentido da vida não está em ter todas as respostas, mas em continuar caminhando com fé, mesmo quando há dúvidas.",

  "“Quando você muda a forma como enxerga o mundo, o mundo muda diante dos seus olhos.”",

  "“A jornada é mais importante que o destino, porque é nela que o seu coração se transforma.”",

  " Esperança e Gratidão",

  "A cada amanhecer, a vida te dá uma nova página em branco. Escreva com coragem, esperança e amor.",

  "A gratidão transforma o que temos em suficiente, e o suficiente em abundância.",

" “Mesmo o menor raio de luz é capaz de romper a escuridão mais densa. Seja essa luz.”",

" “Respire fundo, confie no tempo e lembre-se: as flores não nascem apressadas, mas florescem no momento certo.”"
];

let indiceMensagem = 0;
const elementoMensagem = document.getElementById("mensagem");

function mostrarProximaMensagem() {
  if (!elementoMensagem) return; // segurança
  elementoMensagem.textContent = mensagens[indiceMensagem];
  indiceMensagem = (indiceMensagem + 1) % mensagens.length;
}

const btnMensagemEl = document.getElementById("btnMensagem");
if (btnMensagemEl) {
  btnMensagemEl.addEventListener("click", mostrarProximaMensagem);
}
