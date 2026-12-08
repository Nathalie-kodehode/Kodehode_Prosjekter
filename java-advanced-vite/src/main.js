import './style.css';
import axios from 'axios';

const APIURL = "https://miku-api.vercel.app/vocaloids/"

const response = await axios.get(APIURL)
console.log(response.data)

const app = document.querySelector(`#app`)

const h1 = document.createElement("h1")
h1.textContent = "Hallo!"
app.append(h1)

const h2 = document.createElement("h2")
h2.textContent = "Velkommen til min nettside"
app.append(h2)