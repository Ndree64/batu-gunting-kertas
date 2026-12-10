function getComputerChoice() {
  let acak = Math.random();

  if (acak < 1 / 3) {
    return "paper";
  } else if (acak < 2 / 3) {
    return "rock";
  } else {
    return "scissors";
  }
}

function getHumanChoice() {
  let choice = prompt("Pilih rock, paper, atau scissors:");
  return choice;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
      console.log(`Seri! Keduanya memilih ${humanChoice}.`);
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "scissors" && computerChoice === "paper") ||
      (humanChoice === "paper" && computerChoice === "rock")
    ) {
      console.log(`Human Win! ${humanChoice} mengalahkan ${computerChoice}.`);
      humanScore++;
    } else {
      console.log(`Computer Win! ${computerChoice} mengalahkan ${humanChoice}.`);
      computerScore++;
    }
  }

  for (let i = 1; i <= 5; i++) {
    console.log(`--- Ronde ${i} ---`);
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }

  console.log("=== HASIL AKHIR ===");
  console.log(`Skor Kamu: ${humanScore} | Skor Komputer: ${computerScore}`);

  if (humanScore > computerScore) {
    console.log("Selamat, kamu menang!");
  } else if (computerScore > humanScore) {
    console.log("Komputer menang! Coba lagi.");
  } else {
    console.log("Hasil akhir seri!");
  }
}

playGame();