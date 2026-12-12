const butonat = [...document.querySelectorAll(".filtrat button")];
const kategorite = document.querySelectorAll("main > section");

function shfaqKategorine(butoniAktiv) {
    const emri = butoniAktiv.textContent.trim();
    const teGjitha = butoniAktiv === butonat[0];

    for (const kategoria of kategorite) {
        const titulli = kategoria.querySelector("h2").textContent.trim();
        kategoria.hidden = !teGjitha && titulli !== emri;
    }

    for (const butoni of butonat) {
        butoni.setAttribute("aria-pressed", butoni === butoniAktiv);
    }
}

for (const butoni of butonat) {
    butoni.addEventListener("click", () => shfaqKategorine(butoni));
}

document.querySelector("#shiko-pjaten").addEventListener("click", () => {
    const butoniPasta = butonat.find(butoni => butoni.textContent.trim() === "Pasta");
    shfaqKategorine(butoniPasta);
    document.querySelector("#linguine-karkaleca").scrollIntoView({ block: "center" });
});