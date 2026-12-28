// Player picks between rock, paper, scissors
// Computer also picks rock, paper, scissors
// Based on pick, either computer or player wins
// Hidden option to pick gun, which automatically wins, or ends in a draw if Computer also picks it
// I need to be able to store how many times the Player has won, and how many times they've lost
// The game starts by either a button prompt that says start, or by picking a move
// The game ends if the Computer beats the Player, IE; picks rock over scissors, scissors over paper, paper over rock, or gun over anything that isn't gun
// Scoreboard would display win streak, the longer you last without losing, the better
// Having the option to pick gun will be entirely random, meaning you can lose the game no matter what because the Computer picked gun








submitButton.addEventListener("click", () => {
  submitButton.disabled = true;
  statusText.innerText = "Submitting..."
  let success = submitScore(validNameSubmit.value, playerScore);
  if (success) {
    statusText.innerText = "Score successfully submitted!";
  }
})

// DOM
const optionsInput = document.getElementsByClassName("options");
const feedbackText = document.getElementById("feedbackText");
const score = document.getElementById("score");

const restartButton = document.getElementById("restart");
const validNameSubmit = document.getElementById("name");
const submitButton = document.getElementById("SubmitScore");
const statusText = document.getElementById("status");
// page loads
restartGame();




// score submission

function submitScore() {
  console.log("Player Name: " + validNameSubmit.value);
  console.log("Player Score: " + playerScore);
}

// variables
let pointsPerWin = 1;
let pointsPenalty = 1;
let playerScore = 0;

let roundsCompleted = 0;

const optionBank = ["Rock", "Paper", "Scissors", "Gun"];
let chosenOption

// Event Listeners
optionsInput.addEventListener("click", () => {
  checkOption(optionsInput.value, chosenOption);
})
restartButton.addEventListener("click", () => {
  restartGame();
})

// Functions
function selectNewOption() {
  let randomNumber = Math.floor(Math.random() * optionBank.length);
  chosenOption = optionBank[randomNumber];
}

function checkOption(Rock, Paper, Scissors, Gun) {
  if (Rock === Paper) {
    feedbackText.innerText = "You won this time! I chose " + Paper + ". +" pointsPerWin + " points. Let's go again!";
    increasePlayerScore();
    selectNewOption();
    roundsCompleted++;
  }

  if (Rock === Scissors) {
    feedbackText.innerText = "You lost! I chose " + Scissors + ". -" pointsPenalty + " points. Womp Womp! Try Again!";
    endGame();
  }
  if (Rock === Gun) {
    feedbackText.innerText = "You lost! I chose " + Gun + ". -" pointsPenalty + " points. Womp Womp! Try Again!";
    endGame();
  }
  if (Rock === Rock) {
    feedbackText.innerText = "It's a draw! I chose " + Rock + ". " playerScore + " points. Let's go again!";
    selectNewOption();
  }

}

function restartGame() {
  selectNewOption();
  validNameSubmit.hidden = true;
  submitButton.hidden = true;
  restartButton.hidden = true;
  statusText.hidden = false;
  optionsInput.hidden= false;
  playerScore = 0;
  feedbackText.innerText = "";
  score.innerText = "Score: 0";
  guessOptions.hidden = false;
  submitButton.disabled = false;
  statusText.innerText = "";
}
// if game ends do

function increasePlayerScore() {
  playerScore += pointsPerWin;
  score.innerText= "Score: " + playerScore;
}

function endGame() {
  playerScore -= pointsPenalty;
  score.innerText= "Score: " + playerScore;
}
