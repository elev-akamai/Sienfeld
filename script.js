const characters = [
  {
    name: "Jerry Seinfeld",
    image: "images/Jerry.jpeg",
    quote: "I am not a lesbian. I hate men, but I’m not a lesbian."
  },
  {
    name: "George Costanza",
    image: "images/George.jpeg",
    quote: "It's not a lie if you believe it."
  },
  {
    name: "Elaine Benes",
    image: "images/Elaine.jpeg",
    quote: "Maybe the dingo ate your baby."
  },
  {
    name: "Cosmo Kramer",
    image: "images/Kramer.jpeg",
    quote: "I'm out there, Jerry, and I'm loving every minute of it!"
  }
];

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
