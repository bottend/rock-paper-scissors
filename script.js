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

console.log(getComputerChoice());