//Node Modules

//Allows you to run javascript OUTSIDE of a browser
//JS used to only work inside browsers, but Node.js changes that

//HUSK å leggje til .js i linken når du bruker vanilla JS!
//du kan importere fleire funksjoner i same fil
//men jo fleire du linker samtidig, jo treigere vil koden kjøre (kanskje maks 4-5?)
import { Pluss, Minus } from "./matte-test.js";

console.log(Pluss(3,2))
console.log(Minus(10, 3, 5))


import { greeting } from "./matte-test.js";
console.log(greeting("Duwain"))

//kan skrive i terminalen "node + fil-link" (feks ./matte.js) og terminalen vil skrive ut koden istadenfor å bruke live server.