class Player {
  constructor(id, name) {
    this.id = id;
    this.name = name;
    this.numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  }
}

let playerList = [];
let activePlayer = 0;
let cube1 = 0;
let cube2 = 0;
let cubesThrown = false;
