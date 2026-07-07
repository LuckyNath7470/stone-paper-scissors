function random(num) {
    return Math.ceil(Math.random() * num);
}

// function to get computers choice among stone paper scissor
function getComputerChoice() {
    return random(3);
}
// function to ask user a choice among stone paper scissor
function getUserChoice(){
    let n = prompt("Input a number of your choice between 1 and 3 where 1 represents stone, 2 represents paper and 3 represents scissors : ", 2);
    return n;
}
// function to convert number to stone paper and scissors.
 function numberToString( n){
     if(n==1){
         return "stone";
        }
        else if (n==2){
            return "paper";
        }
        else return "scissors";
    }
// we make a function to play a single round
    function playRound(humanChoice,computerChoice){
    let winner = "draw";
    // stone>scissors
    if(humanChoice=="stone" && computerChoice=="scissors") winner = "human";
    else if(humanChoice=="scissors" && computerChoice=="stone") winner="computer";
    // paper> stone
    else if(humanChoice=="paper" && computerChoice=="stone") winner="human";
    else if(humanChoice=="stone" && computerChoice=="paper") winner="computer";
    // scissors > paper
    else if(humanChoice=="scissors" && computerChoice=="paper") winner="human";
    else if (humanChoice=="paper" && computerChoice=="scissors") winner="computer";
    return winner;
}
// function to decide who wins
// function playGame(){
    //     for(let i = 1; i <= 5; i++){
        //         let humanSelection = numberToString(getUserChoice());
        //         let computerSelection = numberToString(getComputerChoice());
        //     if(humanScore>computerScore) console.log("Congratulations! you won the game by " + humanScore +"-" + computerScore +".");
        //     else if(humanScore<computerScore) console.log("Alas! you lost the game by " + computerScore + "-" + humanScore + ".");
        //     else console.log("Game is draw!, refresh to play again.");
        // }
function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let gc = document.querySelector("div");

    let status = document.createElement("p");
    status.textContent = "First to 5 wins. Choose your move.";

    let sbtn = document.createElement("button");
    sbtn.textContent = "stone";

    let vbtn = document.createElement("button");
    vbtn.textContent = "paper";

    let tbtn = document.createElement("button");
    tbtn.textContent = "scissors";

    gc.appendChild(status);
    gc.appendChild(sbtn);
    gc.appendChild(vbtn);
    gc.appendChild(tbtn);

    function updateStatus() {
        status.textContent = `Score: You ${humanScore} - Computer ${computerScore}`;
    }

    function endGame() {
        let winnerText = humanScore === 5 ? "You won the game!" : "Computer won the game!";
        status.textContent = `${winnerText} Final score ${humanScore}-${computerScore}.`;
        sbtn.disabled = true;
        vbtn.disabled = true;
        tbtn.disabled = true;
    }

    function roundResult(humanChoice) {
        if (humanScore === 5 || computerScore === 5) return;

        let computerSelection = numberToString(getComputerChoice());
        let winner = playRound(humanChoice, computerSelection);

        if (winner === "human") {
            console.log(`Hurray! You won this round. You chose ${humanChoice} and computer chose ${computerSelection}.`);
            humanScore++;
        } else if (winner === "computer") {
            console.log(`Sorry! You lost this round. You chose ${humanChoice} and computer chose ${computerSelection}. Better luck next round.`);
            computerScore++;

        } else {
            console.log(`Draw! Both chose ${computerSelection}.`);
        }

        updateStatus();

        if (humanScore === 5 || computerScore === 5) {
            endGame();
        }
    }

    sbtn.addEventListener("click", () => roundResult("stone"));
    vbtn.addEventListener("click", () => roundResult("paper"));
    tbtn.addEventListener("click", () => roundResult("scissors"));

    updateStatus();
}
playGame();