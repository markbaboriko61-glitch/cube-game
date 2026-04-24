window.startGame = () => {
  let playersCount = parseInt(document.getElementById("playerCount").value);

  if (!playersCount || playersCount < 2) {
    playersCount = 2;
  } else if (playersCount > 6) {
    playersCount = 6;
  }
  playerList = [];
  for (let i = 0; i < playersCount; i++) {
    playerList.push(new Player(i, `Игрок ${i + 1}`));
  }

  activePlayer = 0;
  cubesThrown = false;

  document.getElementById("setupScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.remove("hidden");

  draw();
};

window.rollDice = () => {
  cube1 = Math.floor(Math.random() * 6) + 1;
  cube2 = Math.floor(Math.random() * 6) + 1;
  cubesThrown = true;
  draw();
};

window.chooseSeparate = () => {
  playerList[activePlayer].numbers = playerList[activePlayer].numbers.filter(
    (n) => n !== cube1 && n !== cube2,
  );
  nextTurn();
};

window.chooseSum = () => {
  let sum = cube1 + cube2;
  playerList[activePlayer].numbers = playerList[activePlayer].numbers.filter(
    (n) => n !== sum,
  );
  nextTurn();
};

window.skipTurn = () => {
  nextTurn();
};

const nextTurn = () => {
  if (playerList[activePlayer].numbers.length === 0) {
    let victoryMsg = `Победа! ${playerList[activePlayer].name} закрыл все числа!`;
    document.getElementById("victoryText").innerText = victoryMsg;
    document.getElementById("victoryModal").classList.remove("hidden");
    document.getElementById("gameScreen").classList.add("hidden");
  }

  activePlayer = (activePlayer + 1) % playerList.length;
  cubesThrown = false;
  draw();
};

window.closeVictory = () => {
  document.getElementById("victoryModal").classList.add("hidden");
  document.getElementById("setupScreen").classList.remove("hidden");
};
