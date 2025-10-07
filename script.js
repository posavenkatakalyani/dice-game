let player1 = "Player1";
let player2 = "Player2";

function editNames() {
  player1 = prompt("Enter Player 1 name") || "Player1";
  player2 = prompt("Enter Player 2 name") || "Player2";

  document.getElementById("player1").textContent = player1;
  document.getElementById("player2").textContent = player2;
}

function rollDice() {
  const dice1 = Math.floor(Math.random() * 6) + 1;
  const dice2 = Math.floor(Math.random() * 6) + 1;

  document.getElementById("dice1").setAttribute("src", `images/dice${dice1}.png`);
  document.getElementById("dice2").setAttribute("src", `images/dice${dice2}.png`);

  if (dice1 > dice2) {
    document.querySelector("h1").textContent = `${player1} Wins!`;
  } else if (dice2 > dice1) {
    document.querySelector("h1").textContent = `${player2} Wins!`;
  } else {
    document.querySelector("h1").textContent = "It's a Draw!";
  }
}
