const draw = () => {
  document.getElementById("turnInfo").innerHTML =
    `Ход: <span style="color: #4facfe">${playerList[activePlayer].name}</span>`;

  let btnRoll = document.getElementById("rollBtn");
  let choiceArea = document.getElementById("choiceArea");

  if (cubesThrown) {
    btnRoll.classList.add("hidden");
    choiceArea.classList.remove("hidden");
    document.getElementById("diceResult").innerText = `${cube1} и ${cube2}`;

    let btnSeparate = document.getElementById("sepBtn");
    let btnSum = document.getElementById("sumBtn");
    let myNumbers = playerList[activePlayer].numbers;

    let hasCube1 = myNumbers.includes(cube1);
    let hasCube2 = myNumbers.includes(cube2);

    if (cube1 === cube2) {
      if (hasCube1) {
        btnSeparate.innerText = `Убрать ${cube1}`;
        btnSeparate.disabled = false;
      } else {
        btnSeparate.innerText = `Убрать по отдельности`;
        btnSeparate.disabled = true;
      }
    } else {
      if (hasCube1 && hasCube2) {
        btnSeparate.innerText = `Убрать ${cube1} и ${cube2}`;
        btnSeparate.disabled = false;
      } else if (hasCube1) {
        btnSeparate.innerText = `Убрать ${cube1}`;
        btnSeparate.disabled = false;
      } else if (hasCube2) {
        btnSeparate.innerText = `Убрать ${cube2}`;
        btnSeparate.disabled = false;
      } else {
        btnSeparate.innerText = `Убрать по отдельности`;
        btnSeparate.disabled = true;
      }
    }

    let sum = cube1 + cube2;
    let canUseSum = myNumbers.includes(sum);
    btnSum.innerText = `Убрать сумму (${sum})`;
    btnSum.disabled = !canUseSum;
  } else {
    btnRoll.classList.remove("hidden");
    choiceArea.classList.add("hidden");
  }
  let playersDiv = document.getElementById("playersArea");
  playersDiv.innerHTML = "";

  playerList.forEach((player, index) => {
    let box = document.createElement("div");
    box.className = `player-board ${index === activePlayer ? "active" : "inactive"}`;

    let numsHTML = "";
    for (let i = 1; i <= 12; i++) {
      if (player.numbers.includes(i)) {
        numsHTML += `<span class="num-item">${i}</span>`;
      } else {
        numsHTML += `<span class="num-item crossed">${i}</span>`;
      }
    }

    box.innerHTML = `<h3>${player.name}</h3><div class="numbers">${numsHTML}</div>`;
    playersDiv.appendChild(box);
  });
};
