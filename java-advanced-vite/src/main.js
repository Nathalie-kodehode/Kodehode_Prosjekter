//The Imports
import './style.css';
import axios from 'axios';

//Fruityvice API
const fruityLink = "https://www.fruityvice.com/#1"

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

//The Results
const results = document.createElement("div")
app.append(results);

//Getting the fruits from Fruityvice API
export async function getFruityAPI(name) {
  try {
    results.innerHTML = "Loading in fruits...";

    const response = await axios.get(`${fruityLink}/${name}`);

    createInfoCards(response.data)

  } catch (error) {
  results.innerHTML = "";

  const errorMessage = document.createElement("p");
  errorMessage.textContent = "Sorry, cannot find that fruit.";

  results.append(errorMessage);
}
}

//The Info Cards
function createInfoCards(fruit) {
  results.innerHTML = "";

const card = document.createElement("div");
card.classList.add("InfoCards");

const h3 = document.createElement("h3")
h3.textContent = fruit.name;

const family = document.createElement("p")
family.textContent = "Family: " + fruit.family;

const order = document.createElement("p")
order.textContent = "Order: " + fruit.order;

const genus = document.createElement("p")
genus.textContent = "Genus: " + fruit.genus;

const calories = document.createElement("p")
calories.textContent = "Calories: " + fruit.nutrition.calories;

card.append(h3, family, order, genus, calories);
results.append(data);
}







//async function displayFruit (params = id, name, family, calories)
//if name = fruit in array, display the fruits data from the parameters
//if not, display error message
//also need to add input and submit button, that are linked to this function, and appended to the document 