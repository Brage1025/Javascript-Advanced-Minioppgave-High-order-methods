// Regler for oppgaven:

// Lever lenke til din github repository som inneholder koden.
// Du skal ikke lage funksjoner. Ikke function, ikke piler (=>) for egne helper-funksjoner.
// Istedet bruk kun innebygde javascript metoder.

// Ikke muter products arrayet. Hvis du trenger sortering eller endre verdier, lag en kopi først.

// Lagre resultater i variabler med beskrivende navn (engelsk anbefales).

// Kommenter koden: Én kort setning over hver linje som forklarer hva som skjer.

// Du kan bruke console.log(...) for å sjekke resultatene.

// --------------------------------------------------------------------------------------------------
// Oppgaven:

// Online store - Alvas Marked

// Du får et objekt-array som representerer produkter i en nettbutikk, Alvas Marked:

const products = [
  { name: "Smartphone", price: 800, category: "electronics" },
  { name: "Headphones", price: 150, category: "electronics" },
  { name: "Coffee Maker", price: 100, category: "home appliances" },
  { name: "Blender", price: 250, category: "home appliances" },
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "T-shirt", price: 50, category: "clothing" },
  { name: "Sneakers", price: 300, category: "clothing" },
];

// Alva er en innovativ gründer som selger alt fra elektronikk til klær og kjøkkenapparater.
// En dag møter hun en utfordring: hun trenger hjelp til å analysere produktlisten sin for å
// få bedre kontroll på lageret.

// --------------------------------------------------------------------------------------------------

// 1.
// Bruk en array metode for å hente ut kun produkter som koster mindre enn 200.
// Hint: Det kan være ingen produketer, og det kan være en eller flere produkter som matcher
// dette kriteria.

// Uses .filter to get out all the products with value bellow 200.
const cheapProducts = products.filter((products) => products.price < 200);
// Logs it
console.log(cheapProducts);

// --------------------------------------------------------------------------------------------------

// 2.
// Bruk en array metode for å hente kun produktnavnene for rask oversikt.

// Uses .map to iterate throughout the array while using an arrowfunction to locate the product
// names in the objects.
const productName = products.map((products) => products.name);
// Logs this as well
console.log(productName);

// --------------------------------------------------------------------------------------------------

// 3.
// Bruk en eller flere array metoder for å hente ut alle produkt navnene innendfor kategori
// "electronics".

// Uses a .filter method through the array while with and arrow function to check the category for
// "electronics" before finaly uses .map to only gather the product names as the task ask for.
const electronicProductNames = products
  .filter((products) => products.category === "electronics")
  .map((product) => product.name);
// Logs this out here
console.log(electronicProductNames);

// --------------------------------------------------------------------------------------------------

// 4.
// Bruk en array metode for å finne ut hvis noen av produktene koster 1000 eller mer.
// Hint: Du skal ikke liste ut produktene, bare returne true dersom et eller flere produkter koster
//  1000 eller mer, eller false dersom ingen produkter koster 1000 eller mer.

// Used .some to check if any product costs 1000. It should return either true orfalse
const expensiveProduct = products.some((product) => product.price >= 1000);
// Another log bites the console
console.log(expensiveProduct);

// --------------------------------------------------------------------------------------------------

// 5.
// Bruk en array metode for å finne den totale kostnaden av alle produktene.
// Hint: Du skal bare returne et heltall.

// Sums all the product prices and gets the total inventory value
const totalCost = products.reduce((sum, products) => sum + products.price, 0);
// Gotta' log them all!
console.log(totalCost);

// --------------------------------------------------------------------------------------------------
