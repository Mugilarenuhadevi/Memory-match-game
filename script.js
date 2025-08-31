const grid = document.querySelector('.grid');
const timerDisplay = document.getElementById('timer');
let cardsChosen = [];
let cardsChosenId = [];
let cardsWon = [];


const cardArray = [
  { name: '🍎' }, { name: '🍎' },
  { name: '🐶' }, { name: '🐶' },
  { name: '🚗' }, { name: '🚗' },
  { name: '🎵' }, { name: '🎵' },
  { name: '🌟' }, { name: '🌟' },
  { name: '⚽' }, { name: '⚽' },
  { name: '🎲' }, { name: '🎲' },
  { name: '📚' }, { name: '📚' }
];

cardArray.sort(() => 0.5 - Math.random());

function createBoard() {
  cardArray.forEach((item, i) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.setAttribute('data-id', i);

    const front = document.createElement('div');
    front.classList.add('front');

    const back = document.createElement('div');
    back.classList.add('back');
    back.textContent = item.name;

    card.appendChild(front);
    card.appendChild(back);
    grid.appendChild(card);

    card.addEventListener('click', flipCard);
  });

  startTimer();
}
let gameOver = false;


function flipCard() {
  if (gameOver) return;

  const card = this;
  const cardId = card.getAttribute('data-id');

  if (cardsChosenId.includes(cardId) || card.classList.contains('flip')) return;

  card.classList.add('flip');
  cardsChosen.push(cardArray[cardId].name);
  cardsChosenId.push(cardId);

  if (cardsChosen.length === 2) {
    setTimeout(checkMatch, 500);
  }
}

function checkMatch() {
  const cards = document.querySelectorAll('.card');
  const [firstId, secondId] = cardsChosenId;

  if (cardsChosen[0] === cardsChosen[1]) {
    cards[firstId].removeEventListener('click', flipCard);
    cards[secondId].removeEventListener('click', flipCard);
    cardsWon.push(cardsChosen[0]);
  } else {
    cards[firstId].classList.remove('flip');
    cards[secondId].classList.remove('flip');
  }

  cardsChosen = [];
  cardsChosenId = [];

  if (cardsWon.length === cardArray.length / 2) {
    clearInterval(timerInterval);
    timerDisplay.textContent = `🥳 You won 🎖️ Wonderful!!🔥`;
    gameOver=true;
  }

}

  let timeLeft = 60; 
  let timerInterval;

  function startTimer() {
  timerInterval = setInterval(() => {
    document.getElementById("timer").textContent = `Time Left: ${timeLeft}s`;
    
    if (timeLeft === 5) {
      alert("⚠️ Only 5 seconds left! Hurry up!⏰");
    }

    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(timerInterval);
      timeUp();
    }
  }, 1000);
}

  function timeUp() {
    const playAgain = confirm("⏰ Time is finished! Do you want to play again?");
    if (playAgain) {
      location.reload();
    } else {
      alert("Thanks for playing!");
    }
  }

  

createBoard();