# Antwoorden N1.1: Beveiliging: denken als een aanvaller

## Opdracht 0

**a.** (T2) Open vraag. De kaart op slide 5 heeft negen plekken: 1 een zwak wachtwoord of gedeelde login (mens), 2 het inloggen, 3 de code van de app, 4 de verbinding, 5 de qr-code, 6 het slot zelf, 7 de database, 8 de camera, 9 de beheerder (mens). Goed werk noemt plekken, geen losse onderdelen: "de app" is te grof, "een fout in de code van de app" is goed. Het is geen fout als een leerling een plek noemt die niet op de kaart staat (bijvoorbeeld de stroom van het slot). Het hoort bij het aanvalsoppervlak.

**b.** Open: de leerling vergelijkt de eigen lijst met de negen plekken van de kaart.

## Opdracht 1

**a.** (T2) Voorbeelden, er zijn meer goede antwoorden:

| | Activum | Aanvaller en motief | Kwetsbaarheid | Bedreiging |
| --- | --- | --- | --- | --- |
| 1 | de camerabeelden | een nieuwsgierige buurman, nieuwsgierigheid | een standaardwachtwoord dat niemand wijzigt | de buurman kijkt mee |
| 2 | wie er thuis is (de gewoontes) | een inbreker, geld | de app deelt beelden zonder versleuteling op open wifi | de inbreker ziet wanneer het huis leeg is |
| 3 | de werking van de deurbel (hij moet bellen) | een pestkop, plezier | de wifi heeft een zwak wachtwoord | de deurbel gaat uit of gaat steeds af |

Let op: de kwetsbaarheid is een zwakke plek ("de app deelt beelden zonder versleuteling"), niet wat er daarna gebeurt ("iemand ziet ze"). Dat laatste is de bedreiging.

**b.** (T1) De thermostaat: de eerste zin is een **activum** (de gegevens over wanneer niemand thuis is); de tweede een **aanvaller** met een motief (wil weten wanneer het huis leeg is); de derde een **kwetsbaarheid** (geen versleuteling); de vierde een **bedreiging** (iemand ziet mee wanneer je weg bent).

## Opdracht 2

**a.** (T1) Voorbeelden: de saldo's en betaalgegevens van leerlingen; het menu met de prijzen; de werking van de bestelapp (hij moet bereikbaar zijn tijdens de pauze). Ook goed: de bestelgeschiedenis.

**b.** (T2) Voorbeeld: aanvaller een leerling, motief gratis broodjes, kwetsbaarheid de app rekent een negatief aantal broodjes uit als negatief bedrag (komt in N1.3), bedreiging de leerling krijgt saldo erbij in plaats van eraf. Andere voorbeeld: aanvaller een ex-beheerder, motief wraak, kwetsbaarheid het wachtwoord van de beheerpagina is nooit gewijzigd, bedreiging het menu wordt veranderd of leeggehaald. De vier moeten op elkaar aansluiten.

**c.** (T2) Antwoord hangt van b af. Bij het eerste voorbeeld: integriteit, want de saldo's kloppen niet meer. Bij het tweede: integriteit (menu veranderd) of beschikbaarheid (menu leeg). Vertrouwelijkheid raakt het alleen als iemand gegevens leest die hij niet mag zien.

## Opdracht 3

**a.** (T1) 3 + 1 + 2 = **6** ingangen.

**b.** (T1) "menu aanpassen" vervalt: 3 + 1 + 1 = **5**.

**c.** (T2) De beheerder moet naar de kantine toe om het menu aan te passen. Kleiner oppervlak kost gemak. Elke goede zin over gemak, tijd of kosten is goed.

## Opdracht 4

Getest met Python 3.13 (de code werkt ook op 3.11): de uitvoer voor 4a is `6`. De dictionary-lus uit D1.16 (vwo) is hier niet nodig: het zijn een lus over een lijst en een opzoeking met een sleutel.

**a.** (T1) Uitvoer: 6.

**b.** (T1) Na de eerste ronde is `totaal` 3, na de tweede 4 en na de derde 6. Veelgemaakt: 3, 1, 2 opschrijven (het aantal ingangen per onderdeel in plaats van het lopende totaal).

**c.** (T1) `kantine[1]["ingangen"].append("saldo opwaarderen")` (of de lijst direct aanpassen in de code). Uitvoer: 7. Het oppervlak is gegroeid doordat er een ingang bij is gekomen.

**d.** (T1) `print(len(kantine[0]["ingangen"]))`. Uitvoer: 3.

**e.** (T2)

```python
def meeste_ingangen(systeem):
    beste = None
    hoogste = 0
    for onderdeel in systeem:
        if len(onderdeel["ingangen"]) > hoogste:
            hoogste = len(onderdeel["ingangen"])
            beste = onderdeel["naam"]
    return beste
```

Bij `kantine` geeft hij `"app"` (3 ingangen).

**f.** (T2) Met de functie hierboven het eerste onderdeel in de lijst, omdat `>` een gelijke lengte niet vervangt. Dat is een keuze: wie liever het laatste wil, gebruikt `>=`.

## Opdracht 5

**a.** (T2) Voorbeelden: de verbinding van de app met internet en de plek waar leerlingen iets invoeren vervallen; er is geen app om te hacken; minder code om te onderhouden; geen app-winkel nodig. De beheerpagina blijft wel via internet bereikbaar.

**b.** (T2) Voorbeelden: leerlingen kunnen niet meer bestellen en staan in de rij; de kantine verdient minder; het gemak is weg en leerlingen bedenken omwegen; er komt toch iets anders voor in de plaats (een kassa met een eigen netwerk).

**c.** (I) Kleiner is goed als de ingang weinig oplevert en veel risico geeft (een beheerpagina die iedereen vanaf internet kan bereiken). Het is niet goed als de ingang het hele doel van het systeem is (bestellen). Een goed antwoord noemt dat je een afweging maakt tussen veiligheid en gebruik; dat komt terug in N1.2.

## Opdracht 6

**a.** (I) Open vraag. Kijk of de drie vragen in de goede volgorde staan (buit, zwakste plek, wat kan hij daar doen), of er een zwakke plek staat en geen bedreiging als zwakke plek, en of er niets is uitgeprobeerd op het echte systeem.

**b.** (I) Meestal niet. Een nuttig systeem neemt iets aan of geeft iets door, en dat is een plek. Een rekenmachine zonder internet heeft wel weinig plekken: de knoppen, de batterij en wie hem vasthoudt. Een goed antwoord noemt dat je het oppervlak kleiner kunt maken, maar bijna nooit nul.

## Exit-ticket

1. (T1, doel 1) **6** ingangen (3 + 1 + 2). Veelgemaakt: 3 (het aantal onderdelen in plaats van het aantal ingangen).
2. (T2, doel 2) Kwetsbaarheid: het slot controleert te weinig (alleen het begin van de code). Bedreiging: iemand maakt een code die met ST begint en kan de stalling zonder te betalen gebruiken, of een fiets meenemen. Veelgemaakt: de bedreiging als kwetsbaarheid noemen ("iemand maakt een nepcode"), of het slot zelf de kwetsbaarheid noemen (te grof).
3. (R, doel 3) Nee, niet zonder toestemming: dat is strafbaar (computervredebreuk). Wel melden bij de school (of via het NCSC), en eventueel samen met de school oefenen op een testversie. Fout: "ja, even kijken kan geen kwaad".
4. Open, geen label. Noteer per vraag het percentage. Is minder dan 80% goed bij vraag 2, dan geef ik aan het begin van N1.2 één extra voorbeeld op het bord.

## Veelgemaakte fouten

- Kwetsbaarheid en bedreiging omdraaien. Vraag: "Zit het in het systeem, of is het wat een aanvaller doet?"
- Het activum te grof noemen ("de app"). Vraag: "Wat in de app?"
- Denken dat een aanvaller altijd een slimme hacker is.
- Het oppervlak lezen als "alles wat fout is", terwijl een plek alleen een deur is.
