let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3) //random number 0 to 2

    switch(randomNumber) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

function getHumanChoice() {
    return prompt("Enter rock, paper, or scissors");
}

function playRound(humanChoice, computerChoice) {
    if(humanChoice === "rock") {
        switch(computerChoice) {
            case "rock":
                console.log("Draw!");
                break;
            case "paper":
                console.log("Computer wins!");
                computerScore++;
                break;
            case "scissors":
                console.log("You win!")
                humanScore++;
        }
    }
    else if(humanChoice === "paper") {
        switch(computerChoice) {
            case "rock":
                console.log("You win!");
                humanScore++;
                break;
            case "paper":
                console.log("Draw!");
                break;
            case "scissors":
                console.log("Computer wins!")
                computerScore++;
        }
    }
    else {
        switch(computerChoice) {
            case "rock":
                console.log("Computer wins!");
                computerScore++;
                break;
            case "paper":
                console.log("You win!");
                humanScore++;
                break;
            case "scissors":
                console.log("Draw!")
        }
    }
}


