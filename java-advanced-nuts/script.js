//funksjonen skal finne ut om A er før eller etter B
//skal returne -->TRUE<-- om A er før B
//skal returne -->FALSE<-- om den IKKJE er før B
function isBefore(charA, charB) {

console.log(charA.charCodeAt(0), charB.charCodeAt(0));

if (charA < charB) {
return true
} else {
return false
}

}

//funksjonen skal ta inn eit ord og finne ut om det er eit palindrom
//Om ordet er eit palindrom, skal den returnere TRUE
//Om order IKKJE er det, skal den returnere FALSE
function isPalindrome(word) {

console.log(word[2]) 
}


console.log(isBefore("A", "B")); //TRUE
console.log(isBefore("a", "B")); //er IKKJE kodet for forskjell mellom store og små bokstaver
console.log(isBefore("M", "N"));
console.log(isBefore("B", "A"));

if( isBefore("A","B")){
    //console.log("A før B");

}
else {
    console.log("B er før A");
}

isPalindrome("otto"); //TRUE
isPalindrome("Otto"); //FALSE :')
isPalindrome("Hei på deg"); //FALSE
isPalindrome("SNØballkasting er gøy, men farlig!"); //FALSE

