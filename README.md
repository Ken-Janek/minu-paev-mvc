# Minu päev

Paki ZIP lahti ja ava index.html brauseris. Serverit ega lisapakette pole vaja. Ava testid.html teisel vahelehel. Kõigi kuue mudeli testi ees peab olema „Korras“. Testileht kasutab omaette andmeid.

## MVC

- Model (model.js) hoiab ülesandeid massiivis. Igal ülesandel on nimi ja tõeväärtus tehtud. Mudel eemaldab nime ümbert tühikud, jätab tühja nime lisamata ja muudab töö olekut.
- View (index.html, view.js ja stiil.css) kuvab vormi, nimekirja ja loenduri. Funktsioon kuva loob iga ülesande jaoks märkeruuduga rea.
- Controller (controller.js) reageerib vormi saatmisele ja märkeruudu muutmisele. Ta kutsub mudeli funktsiooni ja annab uuendatud andmed vaatele.

## Kaitsmisel proovimiseks

1. Lisa „Tee kodutöö“. Ridade arv kasvab kolmelt neljale.
2. Märgi viimane rida tehtuks. Kontroller leiab selle indeksi 3, sest loendamine algab nullist ja read on massiiviga samas järjekorras. Mudelis muutub tehtud väärtuseks true. Vaade tõmbab teksti läbi ja näitab „Tehtud 1 / 4“.
3. Eemalda märge. Loendur näitab taas „Tehtud 0 / 4“.
4. Värskenda lehte. Andmed on ainult mälus, seega taastuvad näidisülesanded.
5. Harjutuseks lisa model.js lõppu olemasolevate näidete järgi veel üks lisaYlesanne kutse koos kommentaariga. Salvesta fail ja värskenda mõlemat vahelehte. Alguses on nüüd neli ülesannet. Testid töötavad endiselt, sest nad loevad esialgse arvu massiivist.
