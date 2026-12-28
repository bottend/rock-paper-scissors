const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
        const playerSelection = getPlayerSelection(event);
        const computerSelection = getComputerSelection();

        playRound(playerSelection, computerSelection);
    });
});

let playerScore = 0;
let computerScore = 0;

function getPlayerSelection(event) {
    return event.target.textContent;
}

function getRandomNumber(min, max) {
    return Math.floor((Math.random() * max) + min);
}

function getComputerSelection() {
    let randomNumber = getRandomNumber(1, 3);
    let options = ["ROCK", "PAPER", "SCISSORS"];

    return options[randomNumber - 1];
}

function playRound(playerSelection, computerSelection) {
    if (playerSelection === computerSelection) {
        console.log("It's a TIE!")
    } else if (
        (playerSelection === "ROCK" && computerSelection === "SCISSORS") ||
        (playerSelection === "PAPER" && computerSelection === "ROCK") ||
        (playerSelection === "SCISSORS" && computerSelection === "PAPER")
    ) {
        playerScore++;
        console.log(`You WIN! ${playerSelection} ${playerSelection === "SCISSORS" ? "beat" : "beats"} ${computerSelection}!`);
    } else if (
        (computerSelection === "ROCK" && playerSelection === "SCISSORS") ||
        (computerSelection === "PAPER" && playerSelection === "ROCK") ||
        (computerSelection === "SCISSORS" && playerSelection === "PAPER")
    ) {
        computerScore++;
        console.log(`You LOSE! ${computerSelection} ${computerSelection === "SCISSORS" ? "beat" : "beats"} ${playerSelection}!`);
    }
}