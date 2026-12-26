# Werkblad E2.3: Wachtwoorden veilig opslaan en andere beveiliging

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ontdekt hoe een site je wachtwoord controleert en wat je tegen gevaren doet.

Gebruik nooit een echt wachtwoord, niet op dit blad en niet in je programma.

De codes in de tabellen zijn 64 tekens lang. Op dit blad zie je steeds de eerste 12.

## Opdracht 0: wat staat er in de gelekte database?

| gebruiker | opgeslagen in de database |
| --- | --- |
| Noor | `c7052310ddf1` |
| Sam | `9ed1515819de` |
| Daan | `9ed1515819de` |
| Yara | `9871e0edd0ca` |

**a.** Schrijf op wat je uit de tabel kunt halen, en wat niet.

.................................................................................................

**b.** Welke twee gebruikers hebben dezelfde code? Wat betekent dat?

.................................................................................................

**c.** Het wachtwoord staat er niet in. Hoe kan de site dan toch controleren of Sam het goede wachtwoord typt?

.................................................................................................

## Opdracht 1: welke maatregel, welke laag?

> **Zes maatregelen.** Versleutelen, hash met zout, tweede stap bij het inloggen, updates, firewall, back-up. De laag is de laag van de zwakke plek die de maatregel dichtmaakt. Bij een back-up is het de laag van de kopie. Een firewall blokkeert ongewenste pakketjes.

**a.** Vul bij elke bedreiging de maatregel en de laag in.

| bedreiging | maatregel | laag |
| --- | --- | --- |
| Meekijken op open wifi | | |
| Een virus versleutelt alle bestanden | | |
| Water in de serverruimte | | |

**b.** Pak opdracht 5 van het werkblad van E2.1 erbij. Welk idee van jou past bij een van de zes maatregelen?

## Opdracht 2: inloggen met een hash (havo)

In de database staat voor Noor de hash `c7052310ddf1`. Drie keer probeert iemand in te loggen. De site maakt van wat er getypt wordt een hash.

| getypt | hash daarvan | gelijk aan de opgeslagen hash? | binnen? |
| --- | --- | --- | --- |
| Welkom | `c459cd7dee3c` | | |
| welkom | `c7052310ddf1` | | |
| welkom1 | `874e0cc1eb15` | | |

**a.** Vul de tabel in.

**b.** De site gebruikt nu zout. Noor (zout `w9Pn`) en Yara (zout `k3Rv`) kozen allebei het wachtwoord welkom. Hun opgeslagen hashes zijn `5c8486d531b1` en `d6632eb667c5`. Zie je aan de hashes dat ze hetzelfde wachtwoord hebben? Leg uit.

.................................................................................................

## Opdracht 3: hoe lang duurt raden?

Een computer probeert 10 miljard (10^10) wachtwoorden per seconde. Het wachtwoord is willekeurig gekozen en de hash heeft geen zout. 26^6 betekent 26 tot de macht 6. Je mag een rekenmachine gebruiken.

| soort | aantal mogelijkheden | tijd om ze allemaal te proberen |
| --- | --- | --- |
| 6 kleine letters (26^6) | | |
| 8 kleine letters (26^8) | | |
| 10 kleine letters (26^10) | | |
| 12 kleine letters (26^12) | | |
| 8 tekens uit 94 soorten (94^8) | | |

**a.** Vul de tabel in. Havo: de eerste drie rijen en de laatste. Vwo: alle rijen, begin met 6 en 10 letters. Reken seconden om naar uren of dagen als dat handiger is.

**b.** Hoeveel keer zoveel mogelijkheden krijg je als er één kleine letter bij komt?

.................................................................................................

**c.** Je hebt 8 kleine letters. Wat helpt meer: vier kleine letters erbij, of 8 tekens uit alle 94 soorten? Vergelijk hoeveel keer zoveel mogelijkheden het oplevert.

.................................................................................................

**d. (vwo)** Een echte site gebruikt een trage hashfunctie: een aanvaller haalt maar 10 000 hashes per seconde. Hoe lang duurt het nu om alle wachtwoorden van 8 kleine letters te proberen? Hoeveel keer zo lang is dat?

.................................................................................................

**e.** Waarom gelden deze tijden alleen voor een willekeurig gekozen wachtwoord? Schrijf het op in één zin.

.................................................................................................

## Opdracht 4: zes bedreigingen, zes maatregelen

Dit zijn de zes bedreigingen uit opdracht 5 van het werkblad van E2.1.

**a.** Vul de tabel in. Kies de maatregel uit het kader bij opdracht 1; je mag er twee noemen.

| bedreiging | maatregel | laag | eigenschap die je beschermt |
| --- | --- | --- | --- |
| Een verloren usb-stick met persoonlijke gegevens | | | |
| Meekijken op open wifi | | | |
| Een leerling verandert zijn eigen cijfer | | | |
| Een webshop valt om bij te veel bezoekers | | | |
| Een virus versleutelt alle bestanden | | | |
| Water of brand in de serverruimte | | | |

**b.** Bij welke bedreiging heb je twee maatregelen in twee lagen nodig? Leg uit waarom één maatregel niet genoeg is.

.................................................................................................

**c. (vwo)** Een tweede stap bij het inloggen maakt een site veiliger. Welke eigenschap kan er voor een gebruiker juist onder lijden? Geef een voorbeeld.

.................................................................................................

## Opdracht 5: een hash in Python

Je hebt een computer nodig.

```python
import hashlib

def vingerafdruk(tekst):
    return hashlib.sha256(tekst.encode()).hexdigest()

opgeslagen = vingerafdruk("pizza")
poging = input("Wachtwoord: ")
if vingerafdruk(poging) == opgeslagen:
    print("Welkom")
else:
    print("Geweigerd")
```

Met `.encode()` en `.hexdigest()` maakt Python van een tekst de hash. Die is 64 tekens lang.

**a.** Wat print het programma bij `pizza`, bij `Pizza` en bij een lege invoer? Schrijf eerst je voorspelling op. Typ het programma daarna over en controleer.

**b.** Print `vingerafdruk("pizza")[:12]`. Klopt het met de tabel van opdracht 0?

**c.** Voeg zout toe: `zout = "q8Lw"`, `opgeslagen = vingerafdruk(zout + "pizza")`, en bij de controle `vingerafdruk(zout + poging)`. Wat zijn nu de eerste 12 tekens van de hash voor `pizza`? Vergelijk met opdracht 0 (`9ed1515819de`).

**d.** Kies zelf een wachtwoord (geen echt) en een zout. Laat een klasgenoot drie pogingen doen. Welke komt er binnen?

**e. (vwo)** Meet hoeveel hashes jouw computer per seconde maakt:

```python
import time
begin = time.time()
for i in range(200000):
    vingerafdruk(str(i))
duur = time.time() - begin
print(200000 / duur)
```

Reken met dat getal uit hoe lang het duurt om alle 26^8 wachtwoorden te proberen. Waarom is dat veel langer dan de 21 seconden van opdracht 3?

**f. (extra)** In een lek staan twee hashes zonder zout: `c7052310ddf1` en `9871e0edd0ca`. Schrijf een programma dat van elk woord in deze lijst de eerste 12 tekens van de hash vergelijkt met de twee hashes:

```python
woorden = ["zomer", "welkom", "voetbal", "pizza", "wachtwoord"]
```

Welke hash vind je, en welke niet? Wat leer je hieruit over een wachtwoord dat een gewoon woord is?

## Opdracht 6: vier soorten maatregelen (extra)

Een virus komt binnen via een onbekende usb-stick op een schoolcomputer.

**a.** Welke soort maatregel is elk van deze vier: preventie, detectie, repressie of correctie?

| maatregel | soort |
| --- | --- |
| De virusscanner geeft alarm | |
| Een back-up terugzetten | |
| De computer van het netwerk halen | |
| Geen onbekende usb-sticks meer gebruiken | |

**b.** Een risicoanalyse weegt kans en schade. Waarom regelt een school eerst back-ups, en pas daarna een dure beveiliging tegen iets wat zelden gebeurt?

.................................................................................................

**c.** Een site blokkeert je account na drie foute pogingen. Welk nieuw gevaar ontstaat daardoor? En helpt de blokkade als de database al gestolen is?

.................................................................................................

## Wat snap je nog niet?

Schrijf één vraag op voor het begin van de volgende les.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 0, hint 1.** Kijk naar de lengte van de codes en zoek codes die vaker voorkomen.
- **Opdracht 0, hint 2.** Bij c: wat kan de site doen met wat Sam nu typt?
- **Opdracht 1, hint 1.** Vraag eerst: waar zit de zwakke plek? Daarna: wat maakt die dicht?
- **Opdracht 1, hint 2.** Bij een virus zijn twee dingen nodig: voorkomen en herstellen.
- **Opdracht 2, hint 1.** Vergelijk elke hash teken voor teken met `c7052310ddf1`.
- **Opdracht 3, hint 1.** Aantal mogelijkheden gedeeld door pogingen per seconde geeft seconden.
- **Opdracht 3, hint 2.** Voor 6 letters: reken eerst 26^6 uit en deel door 10 000 000 000.
- **Opdracht 3, hint 3.** Bij c: hoeveel keer zoveel is 26^4? Vergelijk dat met 94^8 gedeeld door 26^8.
- **Opdracht 4, hint 1.** Zoek bij elke rij eerst wat er kapot gaat of uitlekt.
- **Opdracht 4, hint 2.** Bij c: wat als je je telefoon kwijt bent?
- **Opdracht 5, hint 1.** Bij a: bedenk dat een hoofdletter een ander teken is.
- **Opdracht 5, hint 2.** Bij f: maak een lus over `woorden` en gebruik `vingerafdruk(woord)[:12]`.
- **Opdracht 6, hint 1.** Kijk bij elke maatregel wanneer hij werkt: ervoor, tijdens of erna.
- **Opdracht 6, hint 2.** Bij c: wat als iemand expres drie keer fout typt met jouw naam?
