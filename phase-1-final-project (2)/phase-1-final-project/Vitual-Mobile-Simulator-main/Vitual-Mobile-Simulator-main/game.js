const emojis = ["🍎","🍎","⭐","⭐","🎈","🎈","🐱","🐱","🍕","🍕","🚗","🚗","⚽","⚽","🎵","🎵"];
let firstCard = null;
let lockBoard = false;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function startGame() {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  lockBoard = false;
  firstCard = null;

  const shuffled = shuffle([...emojis]);

  shuffled.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.emoji = emoji;
    card.innerHTML = "❓";

    card.addEventListener("click", () => flipCard(card));
    grid.appendChild(card);
  });
}

function flipCard(card) {
  if (lockBoard || card.classList.contains("flipped")) return;

  card.classList.add("flipped");
  card.innerHTML = card.dataset.emoji;

  if (!firstCard) {
    firstCard = card;
  } else {
    checkMatch(card);
  }
}

function checkMatch(secondCard) {
  lockBoard = true;

  if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    resetTurn();
  } else {
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      firstCard.innerHTML = "❓";
      secondCard.innerHTML = "❓";
      resetTurn();
    }, 800);
  }
}

function resetTurn() {
  firstCard = null;
  lockBoard = false;
}

startGame();
