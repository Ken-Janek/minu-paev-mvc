// Loo ülesannete jaoks tühi massiiv.
const ylesanded = [];

// Võta vastu uue ülesande nimi.
function lisaYlesanne(nimi) {
    // Eemalda nime algusest ja lõpust tühikud.
    const tekst = nimi.trim();
    // Lisa ainult sisuga ülesanne.
    if (tekst !== "") {
        // Salvesta nimi ja märgi ülesanne tegemata tööks.
        ylesanded.push({ nimi: tekst, tehtud: false });
    // Lõpeta nime kontroll.
    }
// Lõpeta lisamise funktsioon.
}

// Võta vastu ülesande asukoht ja uus olek.
function muudaOlek(indeks, tehtud) {
    // Salvesta valitud ülesande olek.
    ylesanded[indeks].tehtud = tehtud;
// Lõpeta oleku muutmine.
}

// Lisa esimene näidisülesanne.
lisaYlesanne("Korda matemaatikat");
// Lisa teine näidisülesanne.
lisaYlesanne("Loe raamatust üks peatükk");
// Lisa kolmas näidisülesanne.
lisaYlesanne("Paki koolikott");
