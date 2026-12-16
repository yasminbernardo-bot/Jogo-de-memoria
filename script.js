// Aqui o JavaScript "busca" os elementos do index.html pelo ID para poder, alterar textos, criar cartas e detectar cliques na tela.

const tabuleiro = document.getElementById("tabuleiro");        // Onde as 16 cartas vão aparecer
const tentativasTexto = document.getElementById("tentativas"); // Número de tentativas no placar
const paresTexto = document.getElementById("pares");           // Número de pares encontrados no placar
const tempoTexto = document.getElementById("tempo");           // Contador regressivo de segundos
const botaoIniciar = document.getElementById("iniciar");       // Botão "Iniciar Jogo"
const mensagem = document.getElementById("mensagem");          // Texto de aviso (vitória, derrota, etc.)

//Guardam as informações da partida atual na memória do navegador.
  
const frutas = ["🍎", "🍌", "🍇", "🍉", "🍓", "🍒", "🍍", "🥝"]; // Os 8 símbolos únicos (formarão 16 cartas)
let primeiraCarta = null; // Guarda a 1ª carta clicada na jogada atual
let segundaCarta = null;  // Guarda a 2ª carta clicada na jogada atual
let travado = false;      // Trava o tabuleiro (true = impede cliques enquanto 2 cartas erradas desviram)
let tentativas = 0;       // Conta quantas duplas o jogador já tentou virar
let pares = 0;            // Conta quantos pares certos o jogador já achou (meta: 8)
let tempo = 120;          // Tempo total da partida em segundos (2 minutos)
let relogio = null;       // Guarda o temporizador (setInterval) para podermos pausá-lo ou reiniciá-lo

//FUNÇÃO PARA COMEÇAR OU REINICIAR A PARTIDA é executada toda vez que o jogador clica no botão "Iniciar Jogo".
function iniciarJogo() {
  // Para qualquer cronômetro que já estivesse rodando antes
  clearInterval(relogio);

  // Limpa as cartas da partida anterior e reseta todas as variáveis
  tabuleiro.innerHTML = "";
  primeiraCarta = null;
  segundaCarta = null;
  travado = false;
  tentativas = 0;
  pares = 0;
  tempo = 120;

  // Atualiza os textos na tela para os valores iniciais
  tentativasTexto.textContent = tentativas;
  paresTexto.textContent = pares;
  tempoTexto.textContent = tempo;
  mensagem.textContent = "Encontre os 8 pares!";

  // Duplica a lista de 8 frutas (totalizando 16) e embaralha a ordem aleatoriamente
  let baralho = [...frutas, ...frutas];
  baralho.sort(() => Math.random() - 0.5);

  // Cria os 16 elementos visuais (<div>) das cartas e coloca dentro do tabuleiro
  for (let fruta of baralho) {
    const carta = document.createElement("div"); // Cria uma caixinha nova no HTML
    carta.className = "carta";                   // Aplica o visual fechado do style.css
    carta.textContent = "?";                     // Mostra "?" enquanto a carta está fechada
    carta.dataset.valor = fruta;                 // Esconde o emoji dentro do atributo 'data-valor'

    // Define que, ao clicar nesta carta, a função clicarCarta() será chamada
    carta.onclick = () => clicarCarta(carta);
    tabuleiro.appendChild(carta);                // Adiciona a carta dentro do #tabuleiro
  }

  // Inicia o cronômetro regressivo (roda a cada 1000 milissegundos = 1 segundo)
  relogio = setInterval(() => {
    tempo--;                                     // Diminui 1 segundo
    tempoTexto.textContent = tempo;              // Atualiza o número na tela

    // Verifica se o tempo acabou (=== compara se é exatamente igual a zero)
    if (tempo === 0) {
      clearInterval(relogio);                    // Para o relógio
      travado = true;                            // Bloqueia cliques nas cartas restantes
      mensagem.textContent = "Tempo esgotado! Você perdeu!";
    }
  }, 1000);
}

//Controla o que acontece cada vez que o jogador escolhe uma carta.
function clicarCarta(carta) {
  // Bloqueia a jogada se o tabuleiro estiver travado, se a carta já foi achada ou se clicou nela mesma 2x
  if (travado || carta.classList.contains("virada") || carta === primeiraCarta) {
    return; // Sai da função imediatamente sem fazer nada
  }

  // Vira a carta: aplica o estilo branco do CSS e revela a fruta escondida no dataset
  carta.classList.add("virada");
  carta.textContent = carta.dataset.valor;

  // Se ainda não havia uma 1ª carta selecionada, guarda esta e espera o próximo clique
  if (!primeiraCarta) {
    primeiraCarta = carta;
    return;
  }

  // Se já existia uma 1ª carta, esta passa a ser a 2ª carta da tentativa
  segundaCarta = carta;
  tentativas++;                                  // Soma +1 tentativa
  tentativasTexto.textContent = tentativas;      // Atualiza o placar de tentativas

  // Compara se o emoji da 1ª carta é exatamente igual (===) ao da 2ª carta
  if (primeiraCarta.dataset.valor === segundaCarta.dataset.valor) {

    // --- CASO DE ACERTO ---
    primeiraCarta.classList.add("encontrada");   // Pinta de verde (classe do CSS)
    segundaCarta.classList.add("encontrada");
    pares++;                                     // Soma +1 par encontrado
    paresTexto.textContent = pares;              // Atualiza o placar de pares

    // Limpa as variáveis para a próxima dupla
    primeiraCarta = null;
    segundaCarta = null;

    // Se encontrou todos os 8 pares, o jogador venceu!
    if (pares === 8) {
      clearInterval(relogio);                    // Para o cronômetro
      mensagem.textContent = "Parabéns! Você venceu o jogo!";
    }
  } else {

    //CASO DE ERRO, Trava o tabuleiro para não virar uma 3ª carta                                                                                                                                                            
    travado = true;        

    // Espera 1 segundo (1000ms) para o jogador memorizar antes de esconder as cartas de novo
    setTimeout(() => {
      primeiraCarta.classList.remove("virada");  // Volta ao visual fechado
      segundaCarta.classList.remove("virada");
      primeiraCarta.textContent = "?";           // Esconde a fruta com "?"
      segundaCarta.textContent = "?";

      // Libera as variáveis e destrava o tabuleiro para a próxima tentativa
      primeiraCarta = null;
      segundaCarta = null;
      travado = false;
    }, 1000);
  }
}

//Faz o botão "Iniciar Jogo" executar a função iniciarJogo quando clicado.

botaoIniciar.onclick = iniciarJogo;