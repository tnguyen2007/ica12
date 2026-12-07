const button = document.getElementById('pokemon-btn');
const resultContainer = document.getElementById('result');
const API_URL = 'https://pokeapi.co/api/v2/pokemon/ditto';

async function fetchPokemon() {
    try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();

    const typesList = data.types
    .map((item) => item.type.name)
    .join(', ');
    resultContainer.innerHTML = '';

    const nameHeading = document.createElement('h2');
    nameHeading.textContent = data.name;

    const Image = document.createElement('img');
    Image.src = data.sprites.front_default;
    Image.src.alt = data.name;

    const weightLine = document.createElement('p');
    const weightLabel = document.createElement('strong');
    weightLabel.textContent = 'Weight: ';
    weightLine.append(weightLabel, data.weight);

    const typesLine = document.createElement('p');
    const typesLabel = document.createElement('strong');
    typesLabel.textContent = 'Types: ';
    typesLine.append(typesLabel, typesList);

    resultContainer.append(nameHeading, Image, weightLine, typesLine);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

button.addEventListener('click', fetchPokemon);