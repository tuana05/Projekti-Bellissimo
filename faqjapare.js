console.log("Skedari faqjapare.js u ngarkua me sukses!");


const emriRestorantit = "Bellissimo";
const vitiThemelimit = 1988;
let vitiAktual = 2026;
let vitetTradite = vitiAktual - vitiThemelimit;

console.log ('Mirë se vini ne ${emriRestorantit} - ${vitetTradite} vite tradië italiane!');

const mesazhi = document.querySelector ("#mesazhi-mireseardhjes");
const butoniMenu = document.querySelector ("#btn-menu");

butoniMenu.addEventListener ("clcik", function () {
    mesazhi.textContent = "Duke u hapur menuja jonë tradicionale italiane...."
    console.log("Përdoruesi klikoi butonin Shiko Menunë.");
})