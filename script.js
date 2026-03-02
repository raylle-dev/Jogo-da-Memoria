const gameBoard = document.getElementById("gameBoard");

const icons = [
  "🖤", "🖤",
  "⚡", "⚡",
  "🔥", "🔥",
  "🎮", "🎮",
  "👾", "👾",
  "🌙", "🌙",
  "⭐", "⭐",
  "💀", "💀"
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;

// Embaralhar cartas
icons.sort(() => Math.random() - 0.5);

// Criar cartas
icons.forEach(icon => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <div class="card-front">
      <span>?</span>
    </div>
    <div class="card-back">
      <span>${icon}</span>
    </div>
  `;

  card.addEventListener("click", () => flipCard(card));
  gameBoard.appendChild(card);
});

function flipCard(card) {
  if (lockBoard) return;
  if (card === firstCard) return;

  card.classList.add("flip");

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  checkMatch();
}

function checkMatch() {
  const match =
    firstCard.querySelector(".card-back span").textContent ===
    secondCard.querySelector(".card-back span").textContent;

  match ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  resetBoard();
}

function unflipCards() {
  lockBoard = true;

  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    resetBoard();
  }, 800);
}

function resetBoard() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}