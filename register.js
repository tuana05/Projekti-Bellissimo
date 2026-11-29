const formaRegjitrit = document.getElementById("formaRrgjistrimit");
const emriInput = document.getElementById("emri");
const emailInput =document.getElementById("emailRegjistrimit");
const telefoniInput = document.getElementById("telefoni");
const fjalekalimiInput = document.getElementById("FjalekalimiRegjistrimi");
const konfirmoInput = document.getElementById("konfirmoFjalekalimin");
const butoniShfaq = document.getElementById("butoniShfaqRegjistrimi")
const pranoKushtet = document.getElementById("pranokushtet");
const mesazhi = document.getElementById("mesazhiRegjistrimit");



butoniShfaq.addEventListener("click", function(){
    if(fjalekalimiInput.type === "password") {
        fjalekalimiInput.type = "text";
        konfirmoInput.type = "text";
        butoniShfaq.textContent = "Fshih fjalekalimet";
    } else{
        fjalekalimiInput.type = "password";
        konfirmoInput.type = "password";
        butoniShfaq.textContent = "Shfaq fjalekalimet";
    }
});


formaRegjistrimit.addEventListener("submit",function (event) {
    event.preventDefault();

    const emri = emriInput.value.trim();
    const email = emailInput.value.trim();
    const telefoni = telefoniInput.value.trim();
    const fjalekalimi = fjalekalimiInput.value.trim();
    const konfirmo = konfirmoInput.value;


    if (emri === ""|| email ===""|| telefoni === ""|| fjalekalimi ===""|| konfirmo ==="") {
        mesazhi.style.color = "#b00020";
        mesazhi.textContent = "Plotësoni të gjitha fushat";
    } else if (!email.includes ("@")){
        mesazhi.style.color = "#b00020";
        mesazhi.textContent = "Shkruani emailin tuaj";
    }
});
