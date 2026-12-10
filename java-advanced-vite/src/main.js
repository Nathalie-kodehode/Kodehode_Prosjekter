//The Imports
import "./style.css";
import axios from "axios";

// The API
const fruityLink = "https://foodiecrisp.com/api/v1/foods/fruits.json";

//The App
const app = document.querySelector(`#app`);

//The Fonts
const h1 = document.createElement("h1");
h1.textContent = "FoodieCrisp's Fruity API";
app.append(h1);

const h2 = document.createElement("h2");
h2.textContent = "Try fetching a fruit!";
app.append(h2);

//The Input
const input = document.createElement("input");
input.placeholder = "Enter a fruit's name...";
app.append(input);

const button = document.createElement("button");
button.textContent = "Search Fruit";
app.append(button);

//The Results
const results = document.createElement("div");
app.append(results);

//Getting the fruits from Fruityvice API
export async function getFruityAPI(name) {
  try {
    const loadingMessage = document.createElement("p");
    loadingMessage.classList.add("loadingMessage");
    loadingMessage.textContent = "Loading in fruits...";

    results.innerHTML = "";
    results.append(loadingMessage);

    // Fetch all fruits
    const response = await axios.get(fruityLink);

    const fruits = response.data.foods;

    // Search for the entered fruit
    const searchTerm = name.trim().toLowerCase();
    const searchSlug = searchTerm.replace(/\s+/g, "-");

    const fruit =
      fruits.find(
        (fruit) =>
          fruit.name.toLowerCase() === searchTerm ||
          fruit.slug.toLowerCase() === searchSlug,
      ) ||
      fruits.find(
        (fruit) =>
          fruit.name.toLowerCase().includes(searchTerm) ||
          fruit.slug.toLowerCase().includes(searchSlug),
      );

    if (!fruit) {
      results.innerHTML = "";

      const errorMessage = document.createElement("p");
      errorMessage.classList.add("errorMessage");
      errorMessage.textContent = "Sorry, cannot find that fruit.";

      results.append(errorMessage);
      return;
    }

    createInfoCards(fruit);
  } catch (error) {
    console.error("Error:", error);
    console.error("Response:", error.response?.data);
    console.error("Status:", error.response?.status);

    results.innerHTML = "";

    const errorMessage = document.createElement("p");
    errorMessage.classList.add("errorMessage");
    errorMessage.textContent = "Something went wrong - could not fetch fruits.";

    results.append(errorMessage);
  }
}

//The Info Cards
function createInfoCards(fruit) {
  results.innerHTML = "";

  const card = document.createElement("div");
  card.classList.add("infoCards");

  const h3 = document.createElement("h3");
  h3.textContent = fruit.name;

  //Slug
  const slugTitle = document.createElement("h4");
  slugTitle.textContent = "Family:";
  const slug = document.createElement("p");
  slug.textContent = fruit.slug;

  // Category
  const categoryTitle = document.createElement("h4");
  categoryTitle.textContent = "Category:";

  const category = document.createElement("p");
  category.textContent = fruit.category;

  // Energy
  const energyTitle = document.createElement("h4");
  energyTitle.textContent = "Energy:";

  const energy = document.createElement("p");
  energy.textContent = `${fruit.per100g?.energy ?? "N/A"} kcal / 100g`;

  // Protein
  const proteinTitle = document.createElement("h4");
  proteinTitle.textContent = "Protein:";

  const protein = document.createElement("p");
  protein.textContent = `${fruit.per100g?.protein ?? "N/A"} g / 100g`;

  // Carbs
  const carbsTitle = document.createElement("h4");
  carbsTitle.textContent = "Carbs:";

  const carbs = document.createElement("p");
  carbs.textContent = `${fruit.per100g?.carbs ?? "N/A"} g / 100g`;

  // Fiber
  const fiberTitle = document.createElement("h4");
  fiberTitle.textContent = "Fiber:";

  const fiber = document.createElement("p");
  fiber.textContent = `${fruit.per100g?.fiber ?? "N/A"} g / 100g`;

  card.append(
    h3,
    slugTitle,
    slug,
    categoryTitle,
    category,
    energyTitle,
    energy,
    proteinTitle,
    protein,
    carbsTitle,
    carbs,
    fiberTitle,
    fiber,
  );

  results.append(card);
}

//The "Search Fruit" Button
button.addEventListener("click", () => {
  button.classList.remove("button-animation");
  void button.offsetWidth;
  button.classList.add("button-animation");

  const fruitName = input.value.trim();

  if (fruitName) {
    getFruityAPI(fruitName);
  }
});

//Search with the Enter Key
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    button.click();
  }
});
