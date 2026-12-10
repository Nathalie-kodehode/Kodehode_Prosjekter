//The Imports
import './style.css';
import axios from 'axios';

//Fruityvice API
const fruityLink = "/fruityvice";

//The App
const app = document.querySelector(`#app`)

//The Fonts
const h1 = document.createElement("h1")
h1.textContent = "Fruity API"
app.append(h1);

const h2 = document.createElement("h2")
h2.textContent = "Try fetching a fruit!"
app.append(h2);

//The Input
const input = document.createElement("input")
input.placeholder = "Enter a fruit's name..."
app.append(input);

const button = document.createElement("button")
button.textContent = "Search Fruit"
app.append(button);

//The Results
const results = document.createElement("div")
app.append(results);

//Getting the fruits from Fruityvice API
export async function getFruityAPI(name) {
  try {
    results.innerHTML = "Loading in fruits...";

    const response = await axios.get(`${fruityLink}/${encodeURIComponent(name.toLowerCase())}`);

    createInfoCards(response.data)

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

const h3 = document.createElement("h3")
h3.textContent = fruit.name;

//Family
const family = document.createElement("p")
family.textContent = "Family: " + fruit.family;

//Order
const order = document.createElement("p")
order.textContent = "Order: " + fruit.order;

//Genus
const genus = document.createElement("p")
genus.textContent = "Genus: " + fruit.genus;

//Calories
const calories = document.createElement("p")
calories.textContent = "Calories: " + fruit.nutritions.calories;

card.append(h3, family, order, genus, calories);
results.append(card);
}

//The "Search Fruit" Button
button.addEventListener("click", () => {
const fruitName = input.value.trim();

if (fruitName) {
  getFruityAPI(fruitName);
}
}
);

//Search with the Enter Key
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    button.click();
  }
});