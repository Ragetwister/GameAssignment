// Player picks between rock, paper, scissors
// Computer also picks rock, paper, scissors
// Based on pick, either computer or player wins
// Hidden option to pick gun, which automatically wins, or ends in a draw if Computer also picks it
// I need to be able to store how many times the Player has won, and how many times they've lost
// The game starts by either a button prompt that says start, or by picking a move
// The game ends if the Computer beats the Player, IE; picks rock over scissors, scissors over paper, paper over rock, or gun over anything that isn't gun
// Scoreboard would display win streak, the longer you last without losing, the better
// Having the option to pick gun will be entirely random, meaning you can lose the game no matter what because the Computer picked gun

console.log("Javascript is running!");





// DOM

// Connects JavaScript to the HTML :3
const playerChoiceDisplay = document.getElementById("player-choice");
const computerChoiceDisplay = document.getElementById("computer-choice");


// What we can use, the gun, as the founding fathers intended, always wins, unless its another gun
const choiceButtons = [
  document.getElementById("Rock"),
  document.getElementById("Paper"),
  document.getElementById("Scissors"),
  document.getElementById("Gun")
];

// Something something this is what stuff does, grok, is this real?
const resultDisplay = document.getElementById("feedbackText");
const scoreDisplay = document.getElementById("score");
const scoreboard = document.getElementById("scoreboard");

// References to the buttons, input field and status message used outside normal gameplay.
const restartButton = document.getElementById("restart");
const validNameSubmit = document.getElementById("playerName");
const submitButton = document.getElementById("submitScore");
const statusText = document.getElementById("status");
const nameHere = document.getElementById("nameHere");
const pickMove = document.getElementById("pickMove");




// VARIABLES

// GUUUUUN!
let playerCanUseGun = false;
let computerCanUseGun = false;

// I should really increase this...
let pointsPerWin = 1;

// Why do I even need a comment for this?
let playerScore = 0;

// Maybe I am that stupid...
let roundsCompleted = 0;


// Saves what the computer is gonna do, please don't be gun...
let computerChoice;



// EVENT LISTENERS


// Submit score
// We don't want 500 duplicates to the excel sheat now do we?
submitButton.addEventListener("click", async () => {
  submitButton.disabled = true;
  statusText.innerText = "Submitting...";

  // Informs me that my fridge is running
  let success = await submitScore(validNameSubmit.value, playerScore);

  // Tells me my score is too small :(
  if (success) {
    statusText.innerText = "Score successfully submitted!";
  } else {
    statusText.innerText = "Submission failed. Please try again.";
    submitButton.disabled = false;
  }
});

// Player selects an option
// Loopsie loop with all my options
choiceButtons.forEach((button) => {
  button.hidden = false;

  // 3... 2... 1... DRAW!
  button.addEventListener("click", () => {
    checkOption(button.innerText, computerChoice);
  });
});

// Restarts game, do over time!
restartButton.addEventListener("click", () => {
  restartGame();
});



// GAME FUNCTIONS

// GOLD GOLD GOLD GOLD
function rollD20() {
  return Math.floor(Math.random() * 20) + 1;
}

// Please give me gun
function selectNewOption() {

  // Please do not give the computer gun
  let playerRoll = rollD20();
  let computerRoll = rollD20();

  // RNG for GUN!!!
  playerCanUseGun = playerRoll > 16;
  computerCanUseGun = computerRoll > 16;

  let availableChoices = ["Rock", "Paper", "Scissors"];

  // Let's computer blow my shi smooth off
  if (computerCanUseGun) {
    availableChoices.push("Gun");
  }

  let randomNumber = Math.floor(Math.random() * availableChoices.length);

  computerChoice = availableChoices[randomNumber];

  // Let's me see if I got DA GUN
  choiceButtons.forEach(button => {

    if (button.id === "Gun") {
      button.hidden = !playerCanUseGun;
    } else {
      button.hidden = false;        // Let's me blow computers shi smooth off!!!
    }
  });
}


// Me versus AI, surely I win, right...? I can even rig this...
function checkOption(playerChoice, computerChoice) {

  // How did he get gun
  playerChoiceDisplay.innerText = playerChoice;
  computerChoiceDisplay.innerText = computerChoice;

  // BUT I ALSO HAD GUN!
  if (playerChoice === computerChoice) {
    resultDisplay.innerText = "It's a draw! I chose " + computerChoice + ". " + playerScore + " points. Let's go again!";

    // Let it ride
    selectNewOption();
  }

  else if (
    playerChoice === "Gun" ||
    (playerChoice === "Rock" && computerChoice === "Scissors") ||
    (playerChoice === "Paper" && computerChoice === "Rock") ||
    (playerChoice === "Scissors" && computerChoice === "Paper")
  ) {
    resultDisplay.innerText = "You Won! I chose " + computerChoice + ". " + pointsPerWin + " points. Let's go again!";

    // W!
    increasePlayerScore();
    selectNewOption();
    roundsCompleted++;
  }

  else {
    resultDisplay.innerText = "You lost! I chose " + computerChoice + ". Womp Womp! Try Again!";

    // L
    endGame();
  }
}



// GAME MANAGEMENT!!! VERY IMPORTANT!!


function restartGame() {
  // New options :3
  selectNewOption();

  // We don't need to see this all the time
  validNameSubmit.hidden = true;
  submitButton.hidden = true;
  restartButton.hidden = true;
  nameHere.hidden = true;

  statusText.hidden = false;

  // MY POINTS!
  playerScore = 0;
  roundsCompleted = 0;

  resultDisplay.innerText = "";
  scoreDisplay.innerText = "0";

  submitButton.disabled = false;
  statusText.innerText = "";

  // Whos #1? THATS RIGHT, M- WHY DOES HE HAVE 4000 POINTS?
  showScoreboard();
}



// SCORE MANAGEMENT


// Show me the
function increasePlayerScore() {
  playerScore += pointsPerWin;

  // M O N E Y
  scoreDisplay.innerText = playerScore;
}


// :(
function endGame() {

  // bye bye gun
  choiceButtons.forEach(button => {
    button.hidden = true;
  });

  // Now, we need to see these
  restartButton.hidden = false;
  validNameSubmit.hidden = false;
  submitButton.hidden = false;
  nameHere.hidden = false;
  pickMove.hidden = true;

  // Surely my high score isnt gonna be 15?
  scoreDisplay.innerText = playerScore;
}



// LEADERBOARD / API


// give me the leaderboard
async function showScoreboard() {

  // Why is it taking so long...
  let scoreboardData = await getScoreboard();

  // New phone who dis?
  scoreboard.innerText = "";

  // Loops through the returned scores and adds each player's name and score... Glad I attended monday
  scoreboardData.forEach((score) => {
    scoreboard.innerText += score.name + "'s score: " + score.score + "\n";
  });
}



// INITIALIZATION


// Self explanatory, it blows up the moon
restartGame();
