let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    let result = "";

    if (playerChoice === computerChoice) {
        result = "It's a Draw!";
    } else {
        switch (playerChoice) {
            case 'rock':
                result = (computerChoice === 'scissors') ? "You Win!" : "You Lose!";
                break;
            case 'paper':
                result = (computerChoice === 'rock') ? "You Win!" : "You Lose!";
                break;
            case 'scissors':
                result = (computerChoice === 'paper') ? "You Win!" : "You Lose!";
                break;
        }
    }

    // Update Scores
    if (result === "You Win!") {
        playerScore++;
    } else if (result === "You Lose!") {
        computerScore++;
    }

    updateUI(playerChoice, computerChoice, result);
}

function updateUI(player, computer, result) {
    document.getElementById('player-score').textContent = playerScore;
    document.getElementById('computer-score').textContent = computerScore;
    document.getElementById('result-text').textContent = result;
    
    // Capitalize first letter for display
    const pPretty = player.charAt(0).toUpperCase() + player.slice(1);
    const cPretty = computer.charAt(0).toUpperCase() + computer.slice(1);
    
    document.getElementById('moves-display').textContent = `${pPretty} vs ${cPretty}`;
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    document.getElementById('player-score').textContent = 0;
    document.getElementById('computer-score').textContent = 0;
    document.getElementById('result-text').textContent = "Choose your weapon!";
    document.getElementById('moves-display').textContent = "";
}