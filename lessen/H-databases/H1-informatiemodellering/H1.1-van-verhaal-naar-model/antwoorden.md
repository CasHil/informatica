# Antwoorden H1.1: Van verhaal naar model

## De casus van Smash in vaste vorm

Voor de docent en voor de latere lessen van thema H. Alles is verzonnen.

**Entiteiten en attributen**

| entiteit | attributen |
| --- | --- |
| Lid | naam, geboortejaar, woonplaats |
| Team | naam, trainingsdag, zaal |
| Trainer | naam, diploma |
| Toernooi | naam, datum, plaats |

**Verbanden**

| paar | verband | in twee zinnen |
| --- | --- | --- |
| Lid en Team | één-op-veel | Een lid speelt in één team. Een team heeft veel leden. |
| Team en Trainer | één-op-veel | Een team heeft één trainer. Een trainer traint veel teams (nul, één of meer). |
| Lid en Toernooi | veel-op-veel | Een lid doet mee aan veel toernooien. Een toernooi heeft veel leden. |

Het gegeven "betaald" hoort bij de inschrijving, dus bij de combinatie van lid en toernooi. Dat is het begin van H1.3.

**Gegevens**

| lid | team |
| --- | --- |
| Yara, Fenna, Lotte | Dames 1 (trainer Joris) |
| Sam, Noor, Ravi | Jeugd 16 (trainer Anouk) |
| Daan, Milan | Heren 1 (trainer Joris) |

| toernooi | plaats | leden |
| --- | --- | --- |
| Voorjaarscup | Zeist | Yara, Sam, Daan, Lotte |
| Beachtoernooi | Zandvoort | Yara, Noor, Milan |
| Herfstcup | Utrecht | Yara, Ravi, Daan |

## Opdracht 1

**a.** (T1) Elk lid heeft **1** lijn. Dames 1 heeft **3** lijnen, Jeugd 16 heeft **3** lijnen, Heren 1 heeft **2** lijnen. Samen acht lijnen.

**b.** (T1) Elk team heeft **1** lijn. Joris heeft **2** lijnen (Dames 1 en Heren 1), Anouk heeft **1** lijn. Samen drie lijnen.

**c.** (T1) Yara 3 lijnen, Daan 2 lijnen, Sam, Noor, Ravi, Lotte en Milan 1 lijn, Fenna **0** lijnen. Voorjaarscup 4 lijnen, Beachtoernooi 3, Herfstcup 3. Samen tien lijnen.

Wat de klas moet opmerken: bij lid en team is het getal aan de lidkant steeds 1, aan de teamkant soms meer. Bij lid en toernooi is het aan beide kanten soms meer dan 1.

## Opdracht 2

| | bij één eerste: hoeveel tweede? | bij één tweede: hoeveel eerste? | verband |
| --- | --- | --- | --- |
| **a** (T1) | één klas | veel leerlingen | één-op-veel |
| **b** (T1) | één mentor | veel leerlingen | één-op-veel |
| **c** (T2) | film heeft veel vertoningen | vertoning heeft één film | één-op-veel |

Let op bij **c**: de eerste entiteit is de film, dus bij één film zijn het veel vertoningen. Het verband is hetzelfde als bij a en b (één-op-veel), alleen ligt de "één" aan de andere kant van de tabel. Wie "één film, veel vertoningen" zegt, heeft het goed.

**Rij c in twee zinnen.** Een film draait meerdere keren (heeft veel vertoningen). Een vertoning is van één film.

## Opdracht 3

**a.** (T1) Lid, boek en afdeling.

Noemt een leerling ook "uitlening" of "lening": dat mag. Het is een gebeurtenis, en een gebeurtenis is ook een ding (C2.1). Het verband tussen lid en boek wordt dan in H1.3 een eigen tabel. Hier is het goed als de leerling lid en boek met een veel-op-veel verband verbindt.

**b.** (T1)

| entiteit | attributen |
| --- | --- |
| Lid | naam, woonplaats |
| Boek | titel, jaar van verschijnen |
| Afdeling | naam, verdieping |

**c.** (T2)

| paar | bij één eerste: hoeveel tweede? | bij één tweede: hoeveel eerste? | verband |
| --- | --- | --- | --- |
| lid en boek | veel boeken | veel leden | veel-op-veel |
| boek en afdeling | één afdeling | veel boeken | één-op-veel |

Lid en boek: een lid leent veel boeken. Een boek wordt door veel leden geleend.

Boek en afdeling: een boek staat in één afdeling. Een afdeling heeft veel boeken.

Veelgemaakte fouten:

- Alleen "lid en boek horen bij elkaar" opschrijven zonder te tellen: terug naar de twee vragen.
- Bij boek en afdeling "veel-op-veel" kiezen omdat een afdeling veel boeken heeft: de leerling kijkt maar één kant op.
- "Woonplaats" of "verdieping" als entiteit noemen: die komt in opdracht 5.

## Opdracht 4

**a.** (T2) Eén-op-veel. Een auto heeft één eigenaar. Een eigenaar heeft veel auto's.

**b.** (T2) Veel-op-veel. Een leerling volgt veel vakken. Een vak wordt door veel leerlingen gevolgd.

**c.** (T2) Veel-op-veel. Een lied staat in veel afspeellijsten. Een afspeellijst bevat veel liedjes.

**d.** (T2) Eén-op-veel. Een school heeft veel klassen. Een klas hoort bij één school.

## Opdracht 5

**a.** (I) Schrijver wordt een entiteit. Een schrijver heeft zelf gegevens (land, geboortejaar). Een gegeven dat zelf gegevens krijgt, is geen attribuut meer. Het attribuut "schrijver" bij boek blijft dan als verband staan.

**b.** (I) Wanneer de bieb of de club van de plaats zelf gegevens wil bewaren, bijvoorbeeld het adres van de sporthal, het aantal velden of de reistijd. Zolang alleen de naam van de plaats genoeg is, blijft het een attribuut van toernooi.

**c.** (I) Veel-op-veel. Een boek heeft veel schrijvers (één, twee of meer). Een schrijver schrijft veel boeken.

Veelgemaakte fouten: "plaats is altijd een attribuut" (het hangt af van wat je wilt bewaren), en het verband tussen boek en schrijver als één-op-veel zien omdat de meeste boeken één schrijver hebben (verband gaat over wat mogelijk is).

## Opdracht 6

(I) Eigen antwoord. Controleer drie dingen: een entiteit is een soort ding en geen exemplaar (Klant, niet Sam), een attribuut is een gegeven en geen ding met eigen gegevens, en bij elk verband zijn beide kanten bekeken en twee zinnen geschreven.

## Controlemomenten in de les

| Moment | Slide | Goed |
| --- | --- | --- |
| Ophaalvraag | 2 | B |
| 1 | 11 | C (Toernooi) |
| 2 | 13 | B (één trainer, veel teams) |
| 3 | 15 | D (veel-op-veel) |
| 4 | 16 | A (één film, veel vertoningen) |

## Exit-ticket

1. (T1) Bijvoorbeeld: Klant en Product. Klant: naam, woonplaats. Product: naam, prijs. Goed zijn twee entiteiten en twee attributen die bij dezelfde entiteit horen. Fout: een exemplaar ("Sam") als entiteit noemen, of een attribuut van de ene entiteit bij de andere zetten.
2. (T2) Veel-op-veel. Eén klant koopt veel producten. Eén product wordt door veel klanten gekocht. Veelgemaakte antwoorden: één-op-veel (maar één kant bekeken), en twee zinnen die over dezelfde kant gaan.
3. Open vraag, geen label. Noteer na de les per antwoord het percentage (zie het lesplan); is minder dan 80% goed bij vraag 2, dan doe ik aan het begin van H1.2 één verband hardop met de klas.
