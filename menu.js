const butonat = document.querySelectorAll(".filtrat button");
const kategorite = document.querySelectorAll("main > section");

for (const butoni of butonat) {
    butoni.addEventListener("click", () => {
        const zgjedhja = butoni.textContent.trim();

        for (const kategoria of kategorite) {
            const emri = kategoria.querySelector("h2").textContent.trim();
            kategoria.hidden = zgjedhja !== "Krejt" && emri !== zgjedhja;
        }

        for (const buton of butonat) {
            buton.setAttribute("aria-pressed", buton === butoni);
        }
    });
}