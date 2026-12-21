// Player picks between rock, paper, scissors
// Computer also picks rock, paper, scissors
// Based on pick, either computer or player wins
// Hidden option to pick gun, which automatically wins, or ends in a draw if Computer also picks it
// I need to be able to store how many times the Player has won, and how many times they've lost
// The game starts by either a button prompt that says start, or by picking a move
// The game ends if the Computer beats the Player, IE; picks rock over scissors, scissors over paper, paper over rock, or gun over anything that isn't gun
// Scoreboard would display win streak, the longer you last without losing, the better
// Having the option to pick gun will be entirely random, meaning you can lose the game no matter what because the Computer picked gun





// Press submit button after a valid name (2 or more letters) and then hide the form, header and button while sending it to API
  let button = document.querySelector("button");
  let header = document.querySelector("h1");
  let form = document.querySelector("form");

button.addEventListener("click", () => {
  button.classList.add("hide");
  header.textContent = "";
  form.textContent = "";
})
