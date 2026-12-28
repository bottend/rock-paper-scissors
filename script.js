const buttons = document.querySelectorAll("button");
const messageBox = document.querySelector(".message");
const playerScoreDisplay = document.querySelector(".player-score");
const computerScoreDisplay = document.querySelector(".computer-score");

buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
        const playerSelection = getPlayerSelection(event);
        const computerSelection = getComputerSelection();

        const results = playRound(playerSelection, computerSelection);

        if (playerScore === 5) {
            messageBox.textContent = `You WON the game ${playerScore} to ${computerScore}! Scores have been reset.`;
            playerScore = 0;
            computerScore = 0;
        } else if (computerScore === 5) {
            messageBox.textContent = `You LOST the game ${computerScore} to ${playerScore}! Scores have been reset.`;
            playerScore = 0;
            computerScore = 0;
        } else {
            messageBox.textContent = results;
        }

        playerScoreDisplay.textContent = playerScore;
        computerScoreDisplay.textContent = computerScore;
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
        return "It's a TIE!";
    } else if (
        (playerSelection === "ROCK" && computerSelection === "SCISSORS") ||
        (playerSelection === "PAPER" && computerSelection === "ROCK") ||
        (playerSelection === "SCISSORS" && computerSelection === "PAPER")
    ) {
        playerScore++;
        return `You WIN! ${playerSelection} ${playerSelection === "SCISSORS" ? "beat" : "beats"} ${computerSelection}!`;
    } else if (
        (computerSelection === "ROCK" && playerSelection === "SCISSORS") ||
        (computerSelection === "PAPER" && playerSelection === "ROCK") ||
        (computerSelection === "SCISSORS" && playerSelection === "PAPER")
    ) {
        computerScore++;
        return `You LOSE! ${computerSelection} ${computerSelection === "SCISSORS" ? "beat" : "beats"} ${playerSelection}!`;
    }
}