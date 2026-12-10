//The Imports
import "./style.css";
import axios from "axios";

//The App
const app = document.querySelector(`#app`);

//The Fonts
const h1 = document.createElement("h1");
h1.textContent = "Fruity API";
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

    const response = await axios.get(
      `${fruityLink}/${encodeURIComponent(name.toLowerCase())}`,
    );

    createInfoCards(response.data);
  } catch (error) {
    console.error("Error:", error);
    console.error("Response:", error.response?.data);
    console.error("Status:", error.response?.status);

    results.innerHTML = "";

    const errorMessage = document.createElement("p");
    errorMessage.classList.add("errorMessage");
    errorMessage.textContent = "Sorry, cannot find that fruit.";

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

  //Family
  const familyTitle = document.createElement("h4");
  familyTitle.textContent = "Family:";
  const family = document.createElement("p");
  family.textContent = fruit.family;

  //Order
  const orderTitle = document.createElement("h4");
  orderTitle.textContent = "Order:";
  const order = document.createElement("p");
  order.textContent = fruit.order;

  //Genus
  const genusTitle = document.createElement("h4");
  genusTitle.textContent = "Genus:";
  const genus = document.createElement("p");
  genus.textContent = fruit.genus;

  //Calories
  const caloriesTitle = document.createElement("h4");
  caloriesTitle.textContent = "Calories:";
  const calories = document.createElement("p");
  calories.textContent = fruit.nutritions.calories;

  card.append(
    h3,
    familyTitle,
    family,
    orderTitle,
    order,
    genusTitle,
    genus,
    caloriesTitle,
    calories,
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
