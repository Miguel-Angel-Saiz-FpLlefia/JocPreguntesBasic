const questions = [
  "¿Cuál es la capital de Francia?",
  "¿Qué planeta es conocido como “el planeta rojo”?",
  "¿Cuántos lados tiene un hexágono?",
  "¿Qué idioma se habla en Brasil?",
  "¿En qué continente está Egipto?",
  "¿Quién es el ratón famoso de Disney?",
  "¿Qué instrumento tiene teclas blancas y negras?",
  "¿En qué país nació el flamenco?",
  "¿Cuál es la saga de películas con un anillo mágico?",
  "¿Cómo se llama el superhéroe con capa roja de Krypton?",
  "¿Qué animal es el más grande del mundo?",
  "¿Cuántas patas tiene una araña?",
  "¿Qué gas necesitamos para respirar?",
  "¿Qué fruto da el olivo?",
  "¿Cómo se llama la cría del caballo?",
  "¿Qué color resulta de mezclar azul y amarillo?",
  "¿Cuál es el número romano para 10?",
  "¿Qué día viene después del viernes?",
  "¿Qué figura tiene tres lados?",
  "¿Cuántos jugadores forman un equipo de fútbol en el campo?",
];

let positionPlayer = 1;

let pQuestion = document.querySelector("#preguntas");
let pPlayerPosition = document.querySelector("#posicionJugador");
let pEndGame = document.querySelector("#finalizacion");

let button = document.querySelector("button");
let butonReboot = document.querySelector("#reiniciar");

button.addEventListener("click", async () => {
  const number = Math.floor(Math.random(6) * 6) + 1;
  positionPlayer += number;
  positionPlayer < 20
    ? showQuestionAndPosition(positionPlayer)
    : positionPlayer === 20
    ? endGame(positionPlayer)
    : (positionPlayer = passPosition20(positionPlayer, number));
});

butonReboot.addEventListener("click", async () => {
  console.log("Has intentado reiniciar la partida");
  showQuestionAndPosition(1);
  pEndGame.classList.remove("ganador");
  pEndGame.innerHTML = "";
  button.disabled = false;
  positionPlayer = 1;
});

function showQuestionAndPosition(positionPlayer) {
  pQuestion.innerHTML = questions[positionPlayer - 1];
  pPlayerPosition.innerHTML = positionPlayer;
}

function endGame(positionPlayer) {
  alert("Has ganado felicidades!");
  pQuestion.innerHTML = "Felicidades has llegado a la casilla 20!";
  pPlayerPosition.innerHTML = positionPlayer;
  pEndGame.innerHTML = "🎉Has ganado!🎉";
  button.disabled = true;
  pEndGame.classList.add("ganador");
}

function passPosition20(positionPlayer, number) {
  alert("Tienes que volver a tirar, ya que, te has pasado de la casilla 20");
  positionPlayer -= number;
  console.log("Position player: ", positionPlayer);
  return positionPlayer;
}

showQuestionAndPosition(positionPlayer);
