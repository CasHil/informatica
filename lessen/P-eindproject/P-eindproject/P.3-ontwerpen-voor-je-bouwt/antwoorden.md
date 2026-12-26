# Antwoorden P.3: Eindproject 3: een ontwerp maken

Het beoordelingsmodel van het hele eindproject staat in de [antwoorden van P.1](../P.1-een-kans-zien/antwoorden.md#beoordeling-eindproject). Deze les is mijlpaal 3 en onderdeel 3 (ontwerp, 10 procent, samen).

## De controlemomenten

| Moment | Slide | Vraag | Goed |
| --- | --- | --- | --- |
| Ophaalvraag | 2 | Hoe bewaar je 14 spelers met naam en status? | B: een lijst van dictionaries |
| Voorspelling | 3 | Wat gebeurt er als je Yara's en Daans functie koppelt? | Foutmelding. Het is geen verkeerd antwoord: `tel_komers` geeft een tekst, `genoeg_spelers` vergelijkt met `>=` en kan een tekst en een getal niet vergelijken |
| 1 | 8 | Welke kaart kan Daan gebruiken zonder de code? | C: `tel_komers(spelers)` geeft een getal, bijvoorbeeld 2 |
| 2 | 10 | Je kiest 2 en er gebeurt niets. Welke vraag ontbreekt? | B: wat gebeurt er nu? |
| 3 | 12 | De groep voegt een functie toe. Welke laag verandert? | A: de toepassingslaag |
| 4 | 13 | Een aanroep van de functie van de buren | Een aanroep met een argument van het goede soort en een uitkomst van het goede soort |

## De ontdekking op slide 4

Yara's functie en Daans functie werken los. Samen geeft `genoeg_spelers(tel_komers(spelers), 8)` een foutmelding:

```text
TypeError: '>=' not supported between instances of 'str' and 'int'
```

Dat is de tekst vanaf Python 3.11; ook in oudere versies staat deze zin in de melding. De oplossing is geen andere code maar een afspraak: `tel_komers` geeft een getal terug. Yara past één regel aan (`return n`). Gecontroleerd met Python 3: met de afspraak geeft `genoeg_spelers(tel_komers(spelers), 8)` bij twee komers `False`.

## De kaart van `genoeg_spelers`

(T1)

| naam | erin | eruit | voorbeeld |
| --- | --- | --- | --- |
| genoeg_spelers | het aantal dat komt (getal), het minimum (getal) | waar of niet waar | genoeg_spelers(8, 8) geeft True; genoeg_spelers(7, 8) geeft False |

## Het ontwerp van Noor als voorbeeld

Dit is wat een goede groep na het zelfstandig werken en het huiswerk heeft, voor Noors programma uit P.1 en P.2. Het is een maat, geen sjabloon.

**Blad 5: de gegevens.** Eén ding: een speler. Eigenschappen: naam en status ("komt" of "komt niet"). Structuur: een lijst van dictionaries. Voorbeeld:

```python
spelers = [
    {"naam": "Sam", "status": "komt"},
    {"naam": "Noor", "status": "komt"},
    {"naam": "Daan", "status": "komt niet"},
]
```

*Vwo, tweede structuur:* een dictionary van dictionaries (`{"Sam": {"status": "komt"}, ...}`). Een keuze die klopt: de lijst van dictionaries, want de volgorde van invoer blijft, en een lus over alle spelers is eenvoudiger. De dictionary is sneller bij zoeken op naam; bij 14 spelers maakt dat geen verschil. De groep mag ook de dictionary kiezen als ze het argument geeft.

**Blad 6: de schetsen.**

Moment 1, het hoofdmenu en de eerste handeling:

```text
Training woensdag 17:00
1  Reactie invoeren
2  Lijst tonen
3  Stoppen
Kies 1, 2 of 3: 1
Naam: Sam
Komt Sam? (komt / komt niet): komt
Sam staat nu op de lijst.
```

Moment 2, een fout:

```text
Kies 1, 2 of 3: 7
Dat kan niet. Typ 1, 2 of 3.
```

De drie vragen: wat kan ik hier doen (het menu), wat gebeurt er nu ("Sam staat nu op de lijst"), wat als ik iets fout doe ("Dat kan niet. Typ 1, 2 of 3").

**Blad 7: de functiekaarten.**

| naam | erin | eruit | voorbeeld | bij eis |
| --- | --- | --- | --- | --- |
| lees_lijst | een bestandsnaam (tekst) | een lijst van dictionaries | lees_lijst("spelers.txt") geeft de lijst uit het bestand; bestaat het bestand niet, dan [] | M4 |
| bewaar_lijst | de lijst met spelers, een bestandsnaam | niets, schrijft het bestand | bewaar_lijst(spelers, "spelers.txt") schrijft drie regels, zoals "Sam,komt" | M4 |
| zet_status | de lijst met spelers, een naam (tekst), een status (tekst: "komt" of "komt niet") | niets, verandert de lijst | zet_status(spelers, "Yara", "komt") voegt Yara toe als er nog geen Yara is, anders verandert het haar status | M1 |
| tel_komers | de lijst met spelers | een getal | tel_komers(spelers) geeft 2 bij Sam komt, Noor komt, Daan komt niet | M2 |
| toon_lijst | de lijst met spelers | niets, laat zien | toon_lijst(spelers) laat zien: Komen: 2 van 3: Sam, Noor | M2 |
| genoeg_spelers | het aantal dat komt (getal), het minimum (getal) | waar of niet waar | genoeg_spelers(8, 8) geeft True; genoeg_spelers(7, 8) geeft False | M3 |
| melding | het aantal dat komt (getal) | tekst | melding(7) geeft "Te weinig: nog 1 speler nodig."; melding(8) geeft "Genoeg: de training gaat door." | M3 |

Het hoofdprogramma in woorden: lees de lijst uit het bestand; toon het menu en vraag een keuze; bij 1: vraag een naam en status, controleer de status, zet hem in de lijst en bewaar het bestand; bij 2: toon de lijst, tel de komers en toon de melding; bij 3: stop; bij een andere keuze: zeg dat het niet kan en toon het menu opnieuw.

De kaarten zijn gecontroleerd met een Python-programma dat ze uitvoert: `tel_komers` geeft 2 bij het voorbeeld, `genoeg_spelers(8, 8)` geeft `True`, `melding(7)` geeft "Te weinig: nog 1 speler nodig." en `melding(8)` geeft "Genoeg: de training gaat door." Een lijst bewaren en weer inlezen geeft dezelfde lijst; een bestand dat niet bestaat geeft een lege lijst.

**Blad 8: de lagen.**

| Laag | Wat zit erin |
| --- | --- |
| Toepassingslaag | het menu, de functies, de lijst met spelers; Python voert ons programma uit |
| Logische laag | het besturingssysteem: weet hoe bestanden, het scherm en het toetsenbord werken |
| Fysieke laag | de laptop: de schijf (met `spelers.txt`), het scherm, het toetsenbord |

`bewaar_lijst` en `lees_lijst` schrijven en lezen het bestand. Het bestand staat uiteindelijk op de schijf, in de fysieke laag. Pijlen gaan alleen tussen buren: `open()` van de toepassingslaag naar de logische laag, van daar naar de schijf; `print` van de toepassingslaag naar de logische laag naar het scherm; `input` andersom.

*Vwo, de drie situaties.*

| Situatie | Verandert | Blijft gelijk |
| --- | --- | --- |
| Andere laptop met een ander besturingssysteem | de fysieke en de logische laag | de toepassingslaag: ons programma blijft hetzelfde zolang het geen vast pad bevat |
| De groep voegt een functie toe | de toepassingslaag | de twee lagen eronder |
| Het bestand gaat op een USB-stick | de fysieke laag (andere opslag); het besturingssysteem geeft de stick een pad | de code blijft hetzelfde als de bestandsnaam instelbaar is; staat het pad in de code, dan verandert die ene regel in de toepassingslaag |

**Blad 9: past alles?** M1 zit in `zet_status` en het hoofdprogramma, M2 in `tel_komers` en `toon_lijst`, M3 in `genoeg_spelers` en `melding`, M4 in `lees_lijst` en `bewaar_lijst`. Het voorbeeld van de gegevens komt terug in de voorbeelden van `tel_komers` en `toon_lijst`.

## Extra: kloppen de kaarten, maar het antwoord niet?

(I) Ja. De soorten kloppen, maar de waarden niet. Bij Noor: `zet_status` krijgt "Komt" met een hoofdletter en `tel_komers` zoekt "komt". Allebei tekst, toch telt de speler niet mee. Gecontroleerd in Python: `"Komt" == "komt"` geeft `False`. De afspraak op de kaart: welke teksten precies mogen. Ook goed: verschillende eenheden, zoals euro en cent.

## Het exit-ticket

1. (T2) **Een functiekaart met een voorbeeld.** Doel 1. Goed: een naam, erin met soort, eruit met soort (getal, tekst, lijst, niets of waar/niet waar) en een aanroep met uitkomst. Veelgemaakte foute antwoorden: "eruit: print", "eruit: het resultaat", een voorbeeld zonder uitkomst.
2. (T2) **Wat ziet de gebruiker na een foute invoer?** Doel 2. Goed: een tekst die zegt wat mis was en wat wel kan ("Dat kan niet. Typ 1, 2 of 3."). Veelgemaakte foute antwoorden: "Fout", of een lege regel.
3. (T1) **Welke laag verandert bij een nieuwe laptop?** Doel 3. Goed: de fysieke laag (de laptop zelf), en ook de logische laag als het besturingssysteem anders is; de eigen code in de toepassingslaag blijft hetzelfde. Veelgemaakte foute antwoorden: "alleen de toepassingslaag" of "alles".

## Mijlpaal 3 beoordelen

Lees het ontwerp buiten de les (ongeveer 10 minuten per groep). De niveaus voor onderdeel 3 staan in het beoordelingsmodel van P.1. Kijk naar vijf dingen:

1. Zit elke moet-eis uit P.2 in minstens één functie?
2. Heeft elke functie een kaart met erin en eruit met het soort, en een voorbeeld met echte waarden?
3. Is er een voorbeeld van de gegevens, helemaal uitgeschreven, dat past bij de kaarten?
4. Beantwoorden de twee schetsen de drie vragen, ook de derde (wat als ik iets fout doe)?
5. Gaat elke pijl in het lagenplaatje naar een buurlaag, en staat het bestand in de fysieke laag?

Terugkoppeling: één alinea per groep, schriftelijk op het blad, met de afspraak die nog niet is gemaakt. Niveau 2 betekent alle vijf; niveau 3 betekent dat het ontwerp wordt bijgewerkt als het product verandert (dat zie je pas in de bouwronden).

## Wat je vaak ziet

| Wat de leerling schrijft | Wat het is | Wat je zegt |
| --- | --- | --- |
| "eruit: print" | Geen waarde terug | "Wat kan het hoofdprogramma met die uitkomst doen?" |
| "eruit: het resultaat" | Geen soort | "Is dat een getal, een tekst, een lijst?" |
| Een kaart zonder voorbeeld | Geen afspraak | "Typ een aanroep. Wat komt eruit?" |
| Een schets met alleen het gelukspad | De derde vraag ontbreekt | "Wat staat er als ik 7 typ?" |
| Eén functie `doe_alles` | Geen deeltaken | D1.19: "Wat zijn de deeltaken? Welke eis hoort bij welke?" |
| Een lagenplaatje met pijlen van het programma naar de schijf | Een laag overgeslagen | "Wie praat met de schijf? Programma of besturingssysteem?" |
