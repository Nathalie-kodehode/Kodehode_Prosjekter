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
app.append(h1)

const h2 = document.createElement("h2")
h2.textContent = "Try fetching a fruit!"
app.append(h2)

//The Input
const input = document.createElement("input")
input.placeholder = "Enter a fruit's name..."

export async function getFruityAPI(id, name, family, calories) {
  const response = await axios.get(fruityLink, {
    params: {
      id: id,
      name: name,
family: family,
calories: calories,
query: query
    }
  })
createInfoCards(response.data)
  }
getFruityAPI("Tomato")









//Put these in the function
const h3 = document.createElement("h3")

const p = document.createElement("p")

//async function displayFruit (params = id, name, family, calories)
//if name = fruit in array, display the fruits data from the parameters
//if not, display error message
//also need to add input and submit button, that are linked to this function, and appended to the document