let p = document.querySelector(".result p");
let h1 = document.querySelector(".result h1");

function computerPlay(str) {
  const game = ["rock", "paper", "scissor"];
  const randomNum = Math.floor(Math.random() * 3);

  if (game[randomNum] === str) {
    h1.textContent = `The game is Draw`;
  } else if (str === "rock" && game[randomNum] === "scissor") {
    h1.textContent = `You won the game`;
  } else if (str === "paper" && game[randomNum] === "rock") {
    h1.textContent = `You won the game`;
  } else if (str === "scissor" && game[randomNum] === "paper") {
    h1.textContent = `You won the game`;
  } else {
    h1.textContent = `Computer won the game`;
  }

  p.textContent = `You choose ${str} and Computer choose ${game[randomNum]}`;
}

const rock = document.querySelector(".rock");
let zero = rock.addEventListener("click", () => {
  computerPlay("rock");
});

const paper = document.querySelector(".paper");
paper.addEventListener("click", () => {
  computerPlay("paper");
});

const scissor = document.querySelector(".scissor");
scissor.addEventListener("click", () => {
  computerPlay("scissor");
});
