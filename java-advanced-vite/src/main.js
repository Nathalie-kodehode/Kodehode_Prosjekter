//The Imports
import './style.css';
//axios: gjer api henting lettare, færre linjer med kode
import axios from 'axios';

  //Shortcuts for npm dev run 5173 localhost
  //press r + enter to restart the server
  //press u + enter to show server url
  //press o + enter to open in browser
  //press c + enter to clear console
  //press q + enter to quit

//The API (examples)
//comment shortcut CTRL + *
// const APIURL = "https://miku-api.vercel.app/vocaloids/"
// const response = await axios.get(APIURL)
// console.log(response.data)

// const BaseUrl = "https://api.openweathermap.org/data/2.5/weather"
// export async function getWeatherAPI(query, lang) {
//   const response = await axios.get(BaseUrl, {
//     params: {
//       units: "metric",
//       lang: lang,
//       appid: import.meta.env.VITE_API_KEY,
//       q: query
//     }
//   })
//   CreateInfoCards(response.data)
// }
// getWeatherAPI("Ørsta", "no")

// async function CreateInfoCards(data) {
//   let weatherData = await data

//   const div = document.createElement("div")
//   const h3 = document.createElement("h3")
//   h3.textContent = `By: ${data.name}`
//   const p = document.createElement("p")
//   p.textContent = `Temperatur nå: ${data.main.temp}`
//   const p2 = document.createElement("p")
//   p2.textContent = `Føles som: ${data.main.feels_like}`
//   const p3 = document.createElement("p")
//   p3.textContent = `Minimum Temperatur: ${data.main.temp_min}`
//   const p4 = document.createElement("p")
//   p4.textContent = `Maksimum Temperatur: ${data.main.temp_max}`

//   div.append(h3, p, p2, p3, p4)
//   app.append(div)
// }


//Fruityvice API
const fruityLink = "https://www.fruityvice.com/#1"
export async function getFruityAPI(id, name, family, calories) {
  const response = await axios.get(fruityLink, {
    params: {
      id: id,
      name: name,
family: family,
calories: calories,
appid: import.meta.env.VITE_API_KEY,
query: query
    }
  })
createInfoCards(response.data)
  }
getFruityAPI("Tomato")

//async function displayFruit (params = id, name, family, calories)
//if name = fruit in array, display the fruits data from the parameters
//if not, display error message
//also need to add input and submit button, that are linked to this function, and appended to the document




//The Application
const app = document.querySelector(`#app`)

//The Fonts
const h1 = document.createElement("h1")
h1.textContent = "Fruity API"
app.append(h1)

const h2 = document.createElement("h2")
h2.textContent = "Try fetching a fruit!"
app.append(h2)

//Put these in the function
const h3 = document.createElement("h3")

const p = document.createElement("p")