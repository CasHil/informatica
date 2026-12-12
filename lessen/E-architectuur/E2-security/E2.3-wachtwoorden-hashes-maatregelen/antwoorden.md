# Antwoorden E2.3: Wachtwoorden, hashes en andere technische maatregelen

## Opdracht 0

**a.** (I) Je kunt zien welke gebruikers er zijn en dat elke code even lang is. Je kunt niet lezen wat de wachtwoorden zijn.

**b.** (T2) Sam en Daan hebben dezelfde code. Dezelfde invoer geeft dezelfde uitvoer, dus ze hebben hetzelfde wachtwoord (pizza). Dat is een zwak punt: wie het wachtwoord van Sam kent, kent dat van Daan.

**c.** (I) Goed: de site maakt van wat je typt dezelfde code en kijkt of die gelijk is aan wat er staat. Dat is precies hoe een hash werkt. Accepteer ook een omschrijving zonder het woord hash ("dezelfde machine gebruiken").

## Opdracht 1

(T1) Maatregel en laag per bedreiging:

| Bedreiging | Maatregel | Laag |
| --- | --- | --- |
| Meekijken op open wifi | versleutelen (HTTPS) | logische laag (de pakketjes onderweg) |
| Een virus versleutelt alle bestanden | updates en een back-up | updates: logische laag (de fout in het besturingssysteem, zoals in E2.1); back-up: fysieke laag (kopie op een andere plek) |
| Water in de serverruimte | back-up op een andere plek | fysieke laag |

Vergelijking met het huiswerk: leerlingen schreven in E2.1 eigen woorden op. Een idee past als het hetzelfde doet als de maatregel (bijvoorbeeld "een kopie op een andere plek" is een back-up). Een idee kan beter zijn als het alleen helpt bij één kant (bijvoorbeeld "niet op de server zetten" helpt niet als het toch gebeurt).

## Opdracht 2

**a.** (T1)

| Wat er getypt wordt | Hash daarvan | Gelijk? | Binnen? |
| --- | --- | --- | --- |
| Welkom | `c459cd7dee3c` | nee | nee |
| welkom | `c7052310ddf1` | ja | ja |
| welkom1 | `874e0cc1eb15` | nee | nee |

Een hoofdletter of een teken erbij geeft een totaal andere hash: de site hoeft niet te kijken hoe dichtbij het is.

**b.** (T2) Nee. Door het zout zijn de hashes anders, terwijl het wachtwoord hetzelfde is. Een aanvaller ziet dus niet wie hetzelfde wachtwoord heeft.

## Opdracht 3

**a.** (T1)

| Soort | Aantal mogelijkheden | Tijd bij 10^10 per seconde |
| --- | --- | --- |
| 6 kleine letters | 308 915 776 (ongeveer 3,1 · 10^8) | ongeveer 0,03 seconde |
| 8 kleine letters | ongeveer 2,1 · 10^11 | ongeveer 21 seconden |
| 10 kleine letters | ongeveer 1,4 · 10^14 | ongeveer 14 000 seconden, ruim 3,9 uur |
| 12 kleine letters | ongeveer 9,5 · 10^16 | ongeveer 9,5 miljoen seconden, ongeveer 110 dagen |
| 8 tekens uit 94 soorten | ongeveer 6,1 · 10^15 | ongeveer 610 000 seconden, ongeveer 7 dagen |

**b.** (T1) 26 keer zoveel.

**c.** (T2) Vier letters erbij: 26^4 = 456 976 keer zoveel. Overstappen op 94 soorten bij 8 tekens: (94/26)^8, ongeveer 29 000 keer zoveel. Vier letters erbij helpt dus veel meer (ongeveer 16 keer zoveel winst). Lengte wint van ingewikkeld.

**d.** (T2) 26^8 gedeeld door 10 000 is ongeveer 2,1 · 10^7 seconden, ongeveer 242 dagen. Dat is 10^6 (een miljoen) keer langzamer dan bij 10 miljard per seconde. Een trage hash is een maatregel op de hashfunctie zelf.

**e.** (I) Een woord of een naam staat op een lijst met veelgebruikte wachtwoorden. Die lijst loopt een aanvaller eerst af: dat zijn weinig pogingen. De rekentijden gaan alleen over alle mogelijkheden proberen.

Veelgemaakte fouten: 26 en 94 verwisselen; lengte en aantal soorten optellen in plaats van de macht nemen (26 + 8 in plaats van 26^8).

## Opdracht 4

**a.** (T2)

| Bedreiging | Maatregel | Laag | Eigenschap |
| --- | --- | --- | --- |
| Een verloren usb-stick met persoonlijke gegevens | versleutelen van de stick (E2.2) | fysieke laag | vertrouwelijkheid |
| Meekijken op open wifi | versleutelen: HTTPS (E2.2) | logische laag | vertrouwelijkheid |
| Een leerling verandert zijn eigen cijfer | een tweede stap bij het inloggen van de docent; in de app: alleen de docent mag cijfers wijzigen | toepassingslaag | integriteit |
| Een webshop valt om bij te veel bezoekers | firewall (filtert nepverkeer), meer servers | logische laag | beschikbaarheid |
| Een virus versleutelt alle bestanden | updates en back-up | logische laag (updates) en fysieke laag (back-up) | beschikbaarheid |
| Water of brand in de serverruimte | back-up op een andere plek | fysieke laag | beschikbaarheid |

**b.** (I) Het virus: updates dichten de fout waardoor het virus binnenkwam (voorkomen); een back-up zorgt dat je nog een kopie hebt als het toch gebeurt (herstellen). Elke maatregel doet een ander deel, in een andere laag.

**c.** (I) Beschikbaarheid. Een gebruiker die zijn telefoon kwijt is of geen bereik heeft, komt er niet in. Een goede afweging: een herstelcode of een tweede apparaat, en niet elke keer vragen als het niet nodig is.

## Opdracht 5

**a.** (T1) `pizza`: `9ed1515819de...` (64 tekens), "Welkom". `Pizza`: een heel andere hash, "Geweigerd". Lege invoer: `e3b0c44298fc...`, "Geweigerd" (ook een lege tekst heeft een hash).

**b.** (T1) `vingerafdruk("pizza")[:12]` geeft `9ed1515819de`, gelijk aan de tabel.

**c.** (T2) `vingerafdruk("q8Lw" + "pizza")[:12]` geeft `4f7a0d73d948`, anders dan `9ed1515819de`. Het wachtwoord is hetzelfde, het zout maakt de hash anders.

**d.** (T2) Eigen antwoord. Controleer: de hash is van zout plus wachtwoord, en de klasgenoot ziet het wachtwoord niet.

**e.** (I) Op een gewone computer meestal 10^5 tot enkele 10^6 hashes per seconde (de uitkomst hangt af van de computer en van Python). Bij 10^6 per seconde is 26^8 gedeeld door 10^6 ongeveer 2,1 · 10^5 seconden, ruim twee dagen; bij 10^5 per seconde ruim 24 dagen. Het verschil met 21 seconden: de aanname van 10^10 per seconde komt van speciale hardware, niet van een gewone computer met Python.

## Opdracht 6

**a.** (T2) Bijvoorbeeld:

```python
import hashlib

def vingerafdruk(tekst):
    return hashlib.sha256(tekst.encode()).hexdigest()

woorden = ["zomer", "welkom", "voetbal", "pizza", "wachtwoord"]
lek = ["c7052310ddf1", "9871e0edd0ca"]
for woord in woorden:
    if vingerafdruk(woord)[:12] in lek:
        print("gevonden:", woord)
```

**b.** (T2) Gevonden: `c7052310ddf1` is welkom. Niet gevonden: `9871e0edd0ca` is `tulp7x`, dat staat niet in het lijstje (het bevat een cijfer en is geen woord).

**c.** (I) Een wachtwoord dat een gewoon woord is, vindt iemand snel door een lijst af te lopen, zonder alle mogelijkheden te proberen. Daarom helpt lengte en willekeur, niet het hebben van een bekend woord. De volgende stap (hoe je zulke wachtwoorden verstandig kiest en onthoudt) is een gewoonte, geen techniek.

## Opdracht 7

**a.** (T1) Virusscanner geeft alarm: detectie. Back-up terugzetten: correctie. Computer van het netwerk halen: repressie. Geen onbekende usb-sticks meer gebruiken: preventie. Veelgemaakte fout: de back-up als preventie noemen; hij werkt pas nadat het misging.

**b.** (I) Een risicoanalyse kijkt naar kans en schade. Verlies van alle gegevens (bijvoorbeeld door een schijfcrash) komt vaak voor en doet veel pijn, dus een back-up levert veel op voor weinig geld. Een dure beveiliging tegen een kleine kans levert minder op.

## Exit-ticket

1. (R, doel 1) Een hash is niet terug te rekenen, dus bij een lek ligt er geen wachtwoord op straat. De site maakt een hash van wat je typt en vergelijkt die met de hash in de database. Veelgemaakte fout: "de site versleutelt het wachtwoord" (versleutelen kan terug, een hash niet).
2. (T1, doel 2) 26 keer zoveel (bij kleine letters). Accepteer ook: "elke letter erbij vermenigvuldigt het aantal met het aantal soorten tekens".
3. (T2, doel 3) Een back-up op een andere plek, fysieke laag. Veelgemaakte fout: "updates" of "firewall": die helpen bij fouten en pakketjes, niet bij verbrande hardware.
4. Open, geen label; gebruik de antwoorden voor het begin van de volgende les over beveiliging.

## Controle van de moment-antwoorden in het deck

| Moment | Slide | Goed |
| --- | --- | --- |
| 1 | 2 | C, de publieke sleutel van Sam |
| 2 | 10 | A, de site bewaart het wachtwoord zelf |
| 3 | 12 | B, twee verschillende hashes |
| 4 | 14 | D, 12 kleine letters |
| 5 | 16 | C, een update |
| 6 | 19 | back-up op een andere plek, fysieke laag |
