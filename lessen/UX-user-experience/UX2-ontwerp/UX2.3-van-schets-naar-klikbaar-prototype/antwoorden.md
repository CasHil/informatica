# Antwoorden UX2.3: Van schets naar klikbaar prototype

Voor de docent: uitwerkingen en veelgemaakte fouten. De code is getest: `klikbaar.html` opent op `start` en de vier knoppen van de route leiden naar `tijd`, `gegevens`, `klaar` en terug naar `start`; `padcheck.py` meldt voor het ongewijzigde bestand dat het pad klopt.

## Opdracht 1 (thuis)

**a.** (T1) `tijd`. **b.** (T1) Naar `start`. **c.** (T2) Een scherm met `id="gegevens"` (de naam achter het hekje, zonder het hekje).

Veelgemaakte fouten bij c: "een scherm met de tekst Woensdag 16:00" (de knop is geen scherm), "een scherm met class gegevens" (class is niet de naam).

## Opdracht 2 (T1)

Stap 7 (voorspelling): "Die tijd is net weg", als de namen gelijk zijn. Stap 8 (controle 4): na een tik op Donderdag 10:00 staat de titel "Die tijd is net weg". De nieuwe sectie moet er zo uitzien:

```
<section class="scherm" id="mislukt">
  <h1>Die tijd is net weg</h1>
  <p>Kies een andere tijd.</p>
  <a class="knop" href="#tijd">Terug</a>
</section>
```

Typische fouten: de naam `mislukt` in het scherm maar `Mislukt` in de knop (hoofdletter), een spatie, het hekje vergeten (`href="mislukt"` zoekt een bestand), het blok niet helemaal gekopieerd (zonder `</section>`; dan verdwijnt of vervormt het scherm erna). De docent laat eerst naar de twee namen kijken.

## Opdracht 3 tot en met 5 (opdracht 3 en 4: T2, opdracht 5: T1)

De uitwerking hangt af van het idee van het tweetal. Controleer bij mijlpaal 2:

| Controle | Goed | Veelgemaakte fout |
| --- | --- | --- |
| Schets (opdracht 3a) | Een kader per scherm met de naam erboven, een pijl per knop met de knoptekst erbij | Pijlen zonder knoptekst, of een kader zonder naam |
| Elke knop leidt naar een bestaand scherm | Alle namen in "Leidt naar" staan in de kolom "Scherm (naam)" | Een naam die in de lijst niet voorkomt (`bevestigd` tegenover `klaar`) |
| Elk scherm behalve `start` heeft een knop die ernaar wijst | Elke naam in de kolom Scherm (behalve `start`) komt in "Leidt naar" voor | Een scherm voor mislukt dat niemand bereikt |
| Namen | Kleine letters, geen spaties, kort | `Kies een tijd` als naam (spaties) |
| Aantal schermen | Havo minstens drie, vwo vier met mislukt | Alleen het beginscherm |
| Het ontwerpidee (opdracht 3c) | Zit in een scherm dat de tester echt ziet | Het idee zit in een scherm dat alleen in het bestand staat |
| Meetteken (opdracht 3d) | Telbaar: aantal tikken tot de bevestiging, of de tester ziet het scherm zonder zoeken | "Het is fijn" |

Een voorbeeld van een kloppende lijst voor het idee van Noor (afspraak zonder account), vwo-niveau:

| Scherm | Knop | Leidt naar |
| --- | --- | --- |
| start | Afspraak maken | tijd |
| tijd | Woensdag 16:00 | gegevens |
| tijd | Donderdag 10:00 | mislukt |
| tijd | Terug | start |
| gegevens | Bevestig | klaar |
| gegevens | Andere tijd kiezen | tijd |
| klaar | Naar het begin | start |
| mislukt | Terug | tijd |

Opdracht 5a: alle namen in de kolom "Leidt naar" (tijd, gegevens, mislukt, start, klaar) zijn schermen. Opdracht 5b: tijd (van start), gegevens (van tijd), klaar (van gegevens), mislukt (van tijd): elk scherm behalve start heeft een knop die ernaar wijst. Het kleinste aantal tikken voor de taak "afspraak voor woensdag" is 3: Afspraak maken, Woensdag 16:00, Bevestig; daarna staat Gelukt op het scherm. Dat getal is het meetteken: 3 tikken tot de bevestiging.

## Opdracht 6: foutenjacht

**a.** (T2) **Fout 1 (controlevraag 1):** de knop Annuleer leidt naar `begin`, maar er is geen scherm met die naam: een doodlopende knop. Repareren: de knop naar `start` laten wijzen (of een scherm `begin` maken).

**Fout 2 (controlevraag 2):** het scherm `mislukt` heeft geen enkele knop die ernaar wijst: onbereikbaar. Repareren: een knop die ernaar wijst, bijvoorbeeld Dinsdag 18:00 in `kiesles` naar `mislukt` (die les is vol), of het scherm weglaten als het niet nodig is.

**b.** (T2) Zie de reparaties bij fout 1 en fout 2.

## Opdracht 7 (vwo)

**a.** (T1) Het script haalt de namen van de schermen (achter `id=` in de `section`-regels) en de namen van de knoppen (achter `href="#`) uit het bestand. Het haalt eerst de commentaarblokken weg, zodat de voorbeelden in het commentaar niet meetellen.

**b en c.** (T2) Voorbeeld: verander in `klikbaar.html` de naam `klaar` achter `href="#klaar"` in `klar`. Het script meldt (getest): `Doodlopende knop: een knop wijst naar 'klar', maar er is geen scherm met die naam.` en `Onbereikbaar scherm: geen enkele knop wijst naar 'klaar'.` Eén tikfout geeft dus twee meldingen: de leerling leert dat een enkele verkeerde naam beide fouten tegelijk veroorzaakt.

**d.** (I) Het script meldt `Het pad klopt: elke knop leidt ergens heen en elk scherm is bereikbaar.` (getest).

**e.** (I) Dat is niet terecht: de schermen c en d wijzen alleen naar elkaar en geen enkele knop vanuit `start` of `b` leidt erheen, dus een tester kan ze nooit zien. Het script kijkt alleen of er ergens een knop naar een scherm wijst, niet of je er vanuit `start` kunt komen. Wie dat wil, moet het pad volgen vanaf `start` (dat is zoeken in een graaf, zoals in B1.9; hier niet nodig).

## Controlevragen

| Moment | Vraag | Antwoord |
| --- | --- | --- |
| Voorkennis | Wat hoort bij een ontwerpidee? | C (een effect en een meetteken) |
| 1 | Welk deel is de naam van het scherm? | B (`id="tijd"`) |
| 2 | `href="#betalen"`: welk scherm moet bestaan? | D (een scherm met `id="betalen"`) |
| 3 | Scherm "betaald" bestaat, niemand wijst ernaar | A (een onbereikbaar scherm) |
| 4 | Na een tik op Donderdag 10:00 | "Die tijd is net weg" |

De goede letters zijn C, B, D en A: ze volgen elkaar niet op dezelfde letter.

## Exit-ticket (slide 15)

1. (T1) (doel 1) **Rij: `tijd`, Woensdag 16:00, `gegevens`; `href="#gegevens"`.** Elke pijl wordt één rij en één `href`. Fout: `href="gegevens"` (hekje vergeten), `href="#tijd"` (de naam van het eigen scherm in plaats van het doel), of de rij omgekeerd (van `gegevens` naar `tijd`).
2. (T1) (doel 2) **Niets.** De tester tikt en er gebeurt niets: de knop is doodlopend. De namen moeten precies gelijk zijn. Antwoorden als "de browser meldt een fout" kloppen niet: de browser zwijgt. Veelgemaakt: "er verschijnt een foutmelding" of "het gaat naar het begin".
3. (R) (doel 3) **Een scherm waar geen enkele knop naar wijst** (behalve het eerste scherm `start`). De tester kan het nooit zien.
4. (geen label) Vrije reflectie; sorteer de briefjes op vraag 2.
