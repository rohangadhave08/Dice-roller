const dice1 = document.getElementById('dice1');
const dice2 = document.getElementById('dice2');
const result = document.getElementById('result');
const rollBtn = document.getElementById('rollBtn');

const diceFaces = ['⚀','⚁','⚂','⚃','⚄','⚅'];

rollBtn.addEventListener('click', () => {
  // Animation effect
  dice1.style.transform = 'rotate(360deg)';
  dice2.style.transform = 'rotate(-360deg)';

  setTimeout(() => {
    const roll1 = Math.floor(Math.random() * 6);
    const roll2 = Math.floor(Math.random() * 6);
    dice1.textContent = diceFaces[roll1];
    dice2.textContent = diceFaces[roll2];
    result.textContent = `You rolled ${roll1 + 1} and ${roll2 + 1} (Total: ${roll1 + roll2 + 2})`;

    // Reset transform
    dice1.style.transform = 'rotate(0deg)';
    dice2.style.transform = 'rotate(0deg)';
  }, 300);
});
