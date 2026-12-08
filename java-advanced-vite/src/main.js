//The Imports
import './style.css';
import axios from 'axios';

//The API 
//comment shortcut CTRL + *
// const APIURL = "https://miku-api.vercel.app/vocaloids/"
// const response = await axios.get(APIURL)
// console.log(response.data)

const BaseUrl = "https://api.openweathermap.org/data/2.5/weather"

export async function getWeatherAPI() {
  const response = await axios.get(BaseUrl, {
    params: {
      units: "metric",
      lang: "no",
      appid: import.meta.env.VITE_API_KEY,
      q: "Bergen"
    }
  })
  console.log(response.data)
}
getWeatherAPI()



const app = document.querySelector(`#app`)

//The Fonts
const h1 = document.createElement("h1")
h1.textContent = "Hallo!"
app.append(h1)

const h2 = document.createElement("h2")
h2.textContent = "Velkommen til min nettside"
app.append(h2)