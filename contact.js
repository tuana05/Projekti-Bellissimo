const formulari = document.querySelector(".kontakt-forma form");
const statusi = document.querySelector("#statusi-kontaktit");

formulari.addEventListener("submit", (ngjarja) => {
    ngjarja.preventDefault();
   statusi.textContent = "Fushat janë plotësuar saktë. Për të na shkruar, përdorni emailin te “Ku na gjeni”.";
});