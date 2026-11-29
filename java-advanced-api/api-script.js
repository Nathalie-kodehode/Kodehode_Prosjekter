//Consts
const pokemonContainer = document.getElementById("pokemon-grid");
const searchInput = document.getElementById("pokemon-search");
const searchForm = document.querySelector("form");
const randomButton = document.getElementById("nine-random");

//Connecting the Pokemon API to the webpage
const pokemonLink = "https://pokeapi.co/api/v2";

//Pokemon Array (stores data)
let pokemonList = [];

//Fetch Function
const fetchPokemon = async (url) => {
  //await promise: "kom tilbake når du har den tingen eg vil ha"
  const response = await fetch(url);

  //Error message
  if (!response.ok) {
    throw new Error("Could not fetch Pokemon!");
  }

  const data = await response.json();
  return data;
};

// Get 1 Pokemon
const getPokemon = async (nameOrId) => {
  try {
    //Pokemon information
    const pokemon = await fetchPokemon(
      `${pokemonLink}/pokemon/${encodeURIComponent(nameOrId)}`,
    );

    //Pokemon species information
    const species = await fetchPokemon(pokemon.species.url);

    return {
      ...pokemon,
      speciesData: species,
    };
    //Error message
  } catch (error) {
    console.error(error);
    throw error;
  }
};

//Fetch me 9 random Pokemon!
const randomPokemon = async () => {
  try {
    pokemonContainer.innerHTML = "<p>Loading Pokemon...</p>";

    //The Pokemon ID's are random
    const randomIds = [];

    while (randomIds.length < 9) {
      const randomId = Math.floor(Math.random() * 1010) + 1;

      if (!randomIds.includes(randomId)) {
        randomIds.push(randomId);
      }
    }

    pokemonList = await Promise.all(randomIds.map((id) => getPokemon(id)));

    renderPokemon();
  } catch (error) {
    pokemonContainer.innerHTML = "<p>Something went wrong. Try again.</p>";
    console.log(error);
  }
};

// Get 9 random Pokemon when the button is clicked
randomButton.addEventListener("click", () => {
  randomPokemon();
});

//Render Pokemon
const renderPokemon = () => {
  pokemonContainer.innerHTML = "";

  // Loop through all Pokemon
  pokemonList.forEach((pokemon) => {
    const card = document.createElement("div");
    card.classList.add("pokemon-card");

    const image = pokemon.sprites.front_default;

    const types = pokemon.types
      .map((type) => {
        const typeName = type.type.name;

        return `
      <span class="pokemon-type type-${typeName}">
        ${typeName}
      </span>
    `;
      })
      .join("");

    const genus =
      pokemon.speciesData.genera.find((genus) => genus.language.name === "en")
        ?.genus || "Unknown";

    //Displays image, name, pokedex number and classification of each Pokemon
    card.innerHTML = `
      <img
        class="pokemon-image"
        src="${image}"
        data-direction="front"
        data-shiny="false"
        alt="${pokemon.name}"
      >

      <h3>${pokemon.name}</h3>

      <h3>#${pokemon.id}</h3>

     <div class="pokemon-types">
  <h3>Type:</h3>
  ${types}
</div>

      <p>${genus}</p>
      <div class="pokemon-buttons">
        <button type="button" data-action="direction">
          Change Direction
        </button>

        <button type="button" data-action="shiny">
          Change Sprite
        </button>
      </div>
    `;

    pokemonContainer.appendChild(card);
  });
};

// Search for Pokemon
searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const searchValue = searchInput.value.trim().toLowerCase();

  if (!searchValue) return;

  try {
    pokemonContainer.innerHTML = "<p>Searching...</p>";

    const pokemon = await getPokemon(searchValue);

    pokemonList = [pokemon];

    renderPokemon();
  } catch (error) {
    pokemonContainer.innerHTML = "<p>Pokemon not found. Try another name!</p>";
  }
});

// Change Direction & Change Sprite (Default/Shiny) Buttons
pokemonContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) return;

  const card = button.closest(".pokemon-card");

  if (!card) return;

  const index = [...pokemonContainer.children].indexOf(card);
  const pokemon = pokemonList[index];

  const image = card.querySelector(".pokemon-image");

  // Current image settings
  let direction = image.dataset.direction;
  let shiny = image.dataset.shiny === "true";

  // Change direction
  if (button.dataset.action === "direction") {
    direction = direction === "front" ? "back" : "front";
  }

  // Change shiny/default
  if (button.dataset.action === "shiny") {
    shiny = !shiny;
  }

  // Get the correct sprite
  if (direction === "front") {
    image.src = shiny
      ? pokemon.sprites.front_shiny
      : pokemon.sprites.front_default;
  } else {
    image.src = shiny
      ? pokemon.sprites.back_shiny
      : pokemon.sprites.back_default;
  }

  // Save current settings
  image.dataset.direction = direction;
  image.dataset.shiny = shiny;
});

// START THE WEBSITE
randomPokemon();
