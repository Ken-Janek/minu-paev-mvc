// Leia lehelt lisamise vorm.
const vorm = document.querySelector("form");
// Leia ülesande nime väli.
const sisend = document.querySelector("#nimi");
// Leia nimekirja koht.
const nimekiri = document.querySelector("ul");
// Leia kokkuvõtte koht.
const seis = document.querySelector("#seis");

// Võta kontrollerilt vastu kuvatavad ülesanded.
function kuva(andmed) {
    // Eemalda eelmised read, et need ei korduks.
    nimekiri.replaceChildren();
    // Alusta tehtud tööde lugemist nullist.
    let valmis = 0;
    // Käigu iga ülesande kohta läbi järgmised sammud.
    andmed.forEach(function (too) {
        // Loo uus nimekirja rida.
        const rida = document.createElement("li");
        // Loo silt, et ka teksti klõps muudaks märkeruutu.
        const silt = document.createElement("label");
        // Loo sisend ülesande oleku jaoks.
        const ruut = document.createElement("input");
        // Muuda sisend märkeruuduks.
        ruut.type = "checkbox";
        // Näita mudelis olevat olekut.
        ruut.checked = too.tehtud;
        // Kontrolli, kas töö on tehtud.
        if (too.tehtud) {
            // Suurenda tehtud tööde arvu ühe võrra.
            valmis = valmis + 1;
        // Lõpeta oleku kontroll.
        }
        // Lisa sildile märkeruut ja nimi tavalise tekstina.
        silt.append(ruut, too.nimi);
        // Lisa silt reale.
        rida.append(silt);
        // Näita rida nimekirjas.
        nimekiri.append(rida);
    // Lõpeta ülesannete läbimine.
    });
    // Näita tehtud tööde arvu ja tööde koguarvu.
    seis.textContent = "Tehtud " + valmis + " / " + andmed.length;
// Lõpeta kuvamine.
}
