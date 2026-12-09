// fermeture et ouverture du menu Hamburger au mobile
const liens = document.querySelectorAll(".nav-item a");

liens.forEach(lien => {
    lien.addEventListener("click", () => {
        liens.forEach(a => a.classList.remove("active"));
        lien.classList.add("active");
    });
});
// texte de saisi 
const texte = "Bienvenue sur mon Portfolio !";
const element = document.querySelector("#typing");
const curseur = document.querySelector(".cursor");

let index = 0;

function ecrire() {
    if (index < texte.length) {
        element.textContent += texte.charAt(index);
        index++;
        setTimeout(ecrire, 100);
    } else {
        curseur.style.display = "none";
    }
}

ecrire();