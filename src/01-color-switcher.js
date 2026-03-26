function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, 0)}`;
}

const startBtn = document.querySelector('button[data-start]'); // Ищем кнопку старта
const stopBtn = document.querySelector('button[data-stop]');   // Ищем кнопку стопа
const body = document.querySelector('body');

let timerId = null;

startBtn.addEventListener('click', () => {
  startBtn.disabled = true; // Выключаем кнопку, чтобы нельзя было нажать дважды
  timerId = setInterval(() => {
    body.style.backgroundColor = getRandomHexColor();
  }, 1000);
});

stopBtn.addEventListener('click', () => {
  clearInterval(timerId);
  startBtn.disabled = false; // Включаем кнопку обратно
});