// Kuula vormi saatmist.
vorm.addEventListener("submit", function (syndmus) {
    // Takista lehe uuesti laadimist.
    syndmus.preventDefault();
    // Anna sisestatud nimi mudelile.
    lisaYlesanne(sisend.value);
    // Tühjenda sisestusväli.
    sisend.value = "";
    // Näita uuendatud nimekirja.
    kuva(ylesanded);
// Lõpeta vormi saatmise käsitlemine.
});

// Kuula nimekirja märkeruutude muutmist.
nimekiri.addEventListener("change", function (syndmus) {
    // Leia muudetud märkeruut.
    const ruut = syndmus.target;
    // Leia ruudu nimekirjarida.
    const rida = ruut.closest("li");
    // Koosta kõigist ridadest massiiv.
    const read = Array.from(nimekiri.children);
    // Leia rea järjekorranumber alates nullist.
    const indeks = read.indexOf(rida);
    // Anna mudelile ülesande asukoht ja uus olek.
    muudaOlek(indeks, ruut.checked);
    // Uuenda nimekirja ja kokkuvõtet.
    kuva(ylesanded);
// Lõpeta muudatuse käsitlemine.
});

// Näita lehe avamisel näidisülesandeid.
kuva(ylesanded);
