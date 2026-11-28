const fomraHyrjes = document.getElementById ("forma-hryjes");
const emailHyrjes = document.getElementById ("email-hyrjes");
const fjalekalimiHyrjes = document.getElementById("fjalekalimi-hyrjes");
const butoniShfaq = document.getElementById("butoni-shfaq");
const mesazhiHyrjes = document.getElementById("mesazhi-hyrjes");

butoniShfaq.addEventListener ("click", function () {
    if (fjalekalimiHyrjes.type === "password") {
        fjalekalimiHyrjes.type = text;
        butoniShfaq.textContent = "Fshih";
    }else {
        fjalekalimiHyrjes.type ="password";
        butoniShfaq.textContent = "Shfaq";
    }
});

formaHyrjes.addEventListener("submit",function event() {
    event.preventDefault();

    const email = emailHyrjes.value;
    const fjalekalimi = fjalekalimiHyrjes.value;

    if (email === "" || fjalekalimi === "" ) {
        mesazhiHyrjes.textContent ="Ju lutem plotësoni të gjitha fushat.";
    }else {
        mesazhiHyrjes.textContent= "Mirë se vini," + email +"!";
        formaHyrjes.reset();
        fjalekalimiHyrjes.type ="password";
        butoniShfaq.textContent = "Shfaq";
    } 
});