const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const spellArea = document.getElementById("spellArea");
const ingredients = document.querySelectorAll("#ingredientsList li");

let countdownInterval = null;

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

generateButton.addEventListener("click", () => {
  
  clearInterval(countdownInterval);

  let count = 3;
  spellArea.textContent = count;

  countdownInterval = setInterval(() => {
    count--;

    if (count > 0) {
      spellArea.textContent = count;
    } else {
      clearInterval(countdownInterval);

      
      const randomIndex = Math.floor(Math.random() * ingredients.length);
      const chosenSpell = ingredients[randomIndex].textContent;

      
      spellArea.textContent = `✨ ${chosenSpell} ✨`;
      spellArea.style.backgroundColor = getRandomColor();
    }
  }, 1000);
});

resetButton.addEventListener("click", () => {
  clearInterval(countdownInterval);
  spellArea.textContent = "";
  spellArea.style.backgroundColor = "";
});