
const nameEl = document.getElementById("character-name");
const imageEl = document.getElementById("character-image");
const quoteEl = document.getElementById("character-quote");
const buttonEl = document.getElementById("change-button");

function getRandomCharacter(excludeName) {
  let character;
  do {
    character = characters[Math.floor(Math.random() * characters.length)];
  } while (character.name === excludeName);
  return character;
}

function displayCharacter(character) {
  nameEl.textContent = character.name;
  imageEl.src = character.image;
  quoteEl.textContent = `"${character.quote}"`;
}

let currentCharacter = getRandomCharacter("");
displayCharacter(currentCharacter);

buttonEl.addEventListener("click", () => {
  currentCharacter = getRandomCharacter(currentCharacter.name);
  displayCharacter(currentCharacter);
});
