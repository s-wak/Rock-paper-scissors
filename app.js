const rock_btn = document.querySelector(".rock");
const paper_btn = document.querySelector(".paper");
const scissors_btn = document.querySelector(".scissors");
const display = document.querySelector(".display-div");

let computerMove = "";
let scores = {
    wins: 0,
    losses: 0,
    Ties: 0
}

function computerSide() {
    const randomNum = Math.floor(Math.random() * 9) + 1;
    if (randomNum <= 3) {
        computerMove = "Rock"
    }else if (randomNum > 3 && randomNum <= 6 ) {
        computerMove = "Paper"
    }else{
        computerMove = "Scissors"
    }
}

function playGame (playerMove) {
    computerSide();
    let result = "";
    if ((playerMove === "Rock" && computerMove === "Scissors") ||
       (playerMove === "Paper" && computerMove === "Rock") ||
       (playerMove === "Scissors" && computerMove === "Paper")) {
            scores.wins += 1;
            result = `player Move: ${playerMove}
computer Move: ${computerMove}
Result => player Win || Total Wins: ${scores.wins}`;
            
    }else if ((playerMove === "Rock" && computerMove === "Paper")||
        (playerMove === "Paper" && computerMove === "Scissors")||
        (playerMove === "Scissors" && computerMove === "Rock")) {
            scores.losses += 1;
            result = `player Move: ${playerMove}
computer Move: ${computerMove}
Computer win || You Lose , Total losses: ${scores.losses}`;
    }else{
        scores.Ties += 1;
        result = `player Move: ${playerMove}
computer Move: ${computerMove}
Tie || Total Ties: ${scores.Ties}`;
    }
    console.log(result)
    display.innerHTML = result;
}

rock_btn.addEventListener("click", function () {
    playGame("Rock")
});
paper_btn.addEventListener("click", function () {
    playGame("Paper")
});
scissors_btn.addEventListener("click", function () {
    playGame("Scissors")
});



