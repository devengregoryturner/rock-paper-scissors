function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3) //random number 0 to 2

    switch(randomNumber) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors"
    }
}
