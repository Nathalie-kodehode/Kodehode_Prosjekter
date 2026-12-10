//VITE AND API NOTES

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