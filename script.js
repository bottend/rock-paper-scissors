const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("click", handleClick);
});

function handleClick(event) {
    console.log(event.target.textContent);
}

function getRandomNumber(min, max) {
    return Math.floor((Math.random() * max) + min);
}

function getComputerChoice() {
    let randomNumber = getRandomNumber(1, 3);

    switch(randomNumber) {
        case 1:
            return "rock";
        case 2:
            return "paper";
        case 3:
            return "scissors";
    }
}

function getHumanChoice() {
    return prompt("Make your move.");
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.trim().toLowerCase();
        
        if (humanChoice === "rock" && computerChoice === "scissors") {
            alert("You win! Rock beats Scissors.");
            humanScore++;
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            alert("You win! Paper beats Rock.");
            humanScore++;
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            alert("You win! Scissors beat Paper.");
            humanScore++;
        } else if (computerChoice === "rock" && humanChoice === "scissors") {
            alert("You lose! Rock beats Scissors.");
            computerScore++;
        } else if (computerChoice === "paper" && humanChoice === "rock") {
            alert("You lose! Paper beats Rock.");
            computerScore++;
        } else if (computerChoice === "scissors" && humanChoice === "paper") {
            alert("You lose! Scissors beat Paper.");
            computerScore++;
        } else if (humanChoice === computerChoice) {
            alert("It's a tie!");
        } else {
            alert("Something strange has occurred...");
        }

        return;
    }

    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());

    if (humanScore > computerScore) {
        alert(`You won ${humanScore} to ${computerScore}!`);
    } else if (computerScore > humanScore) {
        alert(`You lost ${computerScore} to ${humanScore}...`);
    } else if (humanScore === computerScore) {
        alert(`You tied with ${humanScore} points!`);
    }
}