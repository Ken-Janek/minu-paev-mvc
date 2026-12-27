// Võta vastu kontrolli tulemus ja testi nimi.
function kontrolli(tingimus, kirjeldus) {
    // Loo tulemuse jaoks rida.
    const tulemus = document.createElement("li");
    // Kontrolli, kas tulemus vastab ootusele.
    if (tingimus) {
        // Näita õnnestumist.
        tulemus.textContent = "Korras – " + kirjeldus;
    // Käsitle ebaõnnestumist.
    } else {
        // Näita ebaõnnestumist.
        tulemus.textContent = "Viga – " + kirjeldus;
    // Lõpeta kontroll.
    }
    // Lisa tulemus lehele.
    document.querySelector("ol").append(tulemus);
// Lõpeta testifunktsioon.
}

// Jäta meelde ülesannete esialgne arv.
const algneArv = ylesanded.length;
// Proovi lisada ainult tühikuid.
lisaYlesanne("   ");
// Kontrolli, et arv ei muutunud.
kontrolli(ylesanded.length === algneArv, "Tühja ülesannet ei lisata");
// Lisa tühikutega nimi.
lisaYlesanne("  Õpi  ");
// Kontrolli uut koguarvu.
kontrolli(ylesanded.length === algneArv + 1, "Lisandus üks ülesanne");
// Leia lisatud ülesanne.
const uus = ylesanded[algneArv];
// Kontrolli nime.
kontrolli(uus.nimi === "Õpi", "Nime ümbert eemaldati tühikud");
// Kontrolli algolekut.
kontrolli(uus.tehtud === false, "Uus töö on tegemata");
// Märgi töö tehtuks.
muudaOlek(algneArv, true);
// Kontrolli uut olekut.
kontrolli(uus.tehtud === true, "Töö sai tehtuks märkida");
// Võta märge maha.
muudaOlek(algneArv, false);
// Kontrolli taastatud olekut.
kontrolli(uus.tehtud === false, "Märke sai eemaldada");
