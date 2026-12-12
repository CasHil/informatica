# Werkblad E2.3: Wachtwoorden, hashes en andere technische maatregelen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Alles op dit blad is verzonnen: de webshop, de gebruikers en de wachtwoorden. Gebruik nooit een echt wachtwoord op dit blad of in je programma.

De codes in de tabellen zijn 64 tekens lang. Op dit blad zie je steeds de eerste 12.

## Opdracht 0: de gelekte database (ontdekken, in de les)

| Gebruiker | Opgeslagen in de database |
| --- | --- |
| Noor | `c7052310ddf1` |
| Sam | `9ed1515819de` |
| Daan | `9ed1515819de` |
| Yara | `9871e0edd0ca` |

**a.** Wat kun je uit deze tabel lezen? Wat kun je niet lezen?

**b.** Welke twee gebruikers hebben dezelfde code? Wat betekent dat?

**c.** Hoe zou de site kunnen controleren of Sam het goede wachtwoord typt, als het wachtwoord er niet staat? Schrijf je idee op.

## Opdracht 1: samen, maatregel en laag

Welke maatregel hoort bij de bedreiging, en in welke laag zit de zwakke plek die hij dichtmaakt? (Een back-up dicht geen zwakke plek; zijn laag is die van de kopie.) Kies uit: versleutelen, hash met zout, tweede stap bij het inloggen, updates, firewall, back-up.

| Bedreiging | Maatregel | Laag |
| --- | --- | --- |
| Meekijken op open wifi | | |
| Een virus versleutelt alle bestanden | | |
| Water in de serverruimte | | |

Vergelijk met je ideeën van het huiswerk (E2.1, opdracht 5). Welk idee van jou past bij een van de maatregelen? Welk idee kan nog beter?

## Opdracht 2: inloggen met een hash (havo)

In de database staat voor Noor de hash `c7052310ddf1`. Daarna proberen drie mensen in te loggen. De site maakt van wat ze typen een hash:

| Wat er getypt wordt | Hash daarvan | Gelijk aan de opgeslagen hash? | Binnen? |
| --- | --- | --- | --- |
| Welkom | `c459cd7dee3c` | | |
| welkom | `c7052310ddf1` | | |
| welkom1 | `874e0cc1eb15` | | |

**a.** Vul de tabel in.

**b.** De site gebruikt nu zout. Noor (zout `w9Pn`) en Yara (zout `k3Rv`) kozen allebei het wachtwoord welkom. Hun opgeslagen hashes zijn `5c8486d531b1` en `d6632eb667c5`. Kun je aan de hashes zien dat ze hetzelfde wachtwoord hebben? Leg uit.

## Opdracht 3: hoe lang duurt raden? (havo en vwo)

Een computer probeert 10 miljard (10^10) wachtwoorden per seconde. Het wachtwoord is willekeurig gekozen en de hash heeft geen zout. Gebruik je rekenmachine.

| Soort | Aantal mogelijkheden | Tijd om alle te proberen |
| --- | --- | --- |
| 6 kleine letters (26^6) | | |
| 8 kleine letters (26^8) | | |
| 10 kleine letters (26^10) | | |
| 12 kleine letters (26^12) | | |
| 8 tekens uit 94 soorten (94^8) | | |

**a.** Vul de tabel in (havo: de eerste drie rijen en de laatste; vwo: alle). Reken seconden om naar uren of dagen als dat handiger is.

**b.** Hoeveel keer zoveel mogelijkheden krijg je als er één kleine letter bij komt?

**c.** Je hebt 8 kleine letters. Wat helpt meer: vier kleine letters erbij, of overstappen op alle 94 soorten tekens (nog steeds 8 tekens)? Reken met de verhouding van het aantal mogelijkheden.

**d.** (vwo) Een echte site gebruikt een trage hashfunctie, zodat een aanvaller maar 10 000 hashes per seconde haalt. Hoe lang duurt het nu om 8 kleine letters allemaal te proberen? Hoeveel keer langzamer is dat dan bij 10 miljard per seconde?

**e.** (huiswerk) Waarom gelden deze tijden alleen als het wachtwoord willekeurig is gekozen? Schrijf één zin.

## Opdracht 4: zes bedreigingen, zes maatregelen (havo en vwo)

Dit zijn de zes bedreigingen van E2.1 (opdracht 5). **a.** Vul in: de maatregel (kies uit opdracht 1, maar je mag er twee noemen), de laag en de eigenschap die je beschermt.

| Bedreiging | Maatregel | Laag | Eigenschap |
| --- | --- | --- | --- |
| Een verloren usb-stick met persoonlijke gegevens | | | |
| Meekijken op open wifi | | | |
| Een leerling verandert zijn eigen cijfer | | | |
| Een webshop valt om bij te veel bezoekers | | | |
| Een virus versleutelt alle bestanden | | | |
| Water of brand in de serverruimte | | | |

**b.** Bij welke bedreiging heb je twee maatregelen in twee lagen nodig? Leg uit waarom één maatregel niet genoeg is.

**c.** (vwo) Een tweede stap bij het inloggen maakt een site veiliger. Welke eigenschap van een gebruiker kan er juist onder lijden? Geef een voorbeeld.

## Opdracht 5: een hash in Python (huiswerk, computer, havo en vwo)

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

`.encode()` en `.hexdigest()` zijn gegeven regels: zo maakt Python van een tekst de hash. De uitkomst is 64 tekens lang.

**a.** (traceren) Typ het programma over. Voorspel eerst wat je krijgt bij `pizza`, bij `Pizza` en bij een lege invoer. Controleer.

**b.** (uitleggen) Print `vingerafdruk("pizza")[:12]`. Klopt het met de tabel van opdracht 0?

**c.** (schrijven) Voeg zout toe: `zout = "q8Lw"`, `opgeslagen = vingerafdruk(zout + "pizza")`, en bij de controle `vingerafdruk(zout + poging)`. Welke 12 tekens komen er nu uit voor `pizza`? Vergelijk met opdracht 0 (`9ed1515819de`).

**d.** (schrijven) Kies zelf een verzonnen wachtwoord en een zout. Laat een klasgenoot raden welke van drie pogingen er in komt, zonder dat hij je wachtwoord ziet.

**e.** (vwo, schrijven) Meet hoeveel hashes jouw computer per seconde maakt:

```python
import time
begin = time.time()
for i in range(200000):
    vingerafdruk(str(i))
duur = time.time() - begin
print(200000 / duur)
```

Reken met dat getal uit hoe lang 8 kleine letters (26^8) duurt. Waarom is dat veel langer dan de 21 seconden van opdracht 3?

## Opdracht 6: waarom een woord niet genoeg is (extra, computer)

In een verzonnen lek staan twee hashes zonder zout: `c7052310ddf1` en `9871e0edd0ca`. Een lijstje van veelgebruikte woorden:

```python
woorden = ["zomer", "welkom", "voetbal", "pizza", "wachtwoord"]
```

**a.** (schrijven) Schrijf een programma dat van elk woord de eerste 12 tekens van de hash vergelijkt met de twee hashes. Dit is dezelfde controle als bij het inloggen, voor vijf woorden.

**b.** (uitleggen) Welke hash is gevonden? Welke niet? Waarom niet?

**c.** (uitleggen) Wat leer je hieruit over een wachtwoord dat een gewoon woord is?

## Opdracht 7: vier soorten maatregelen (extra, huiswerk)

Een virus komt binnen via een onbekende usb-stick op een schoolcomputer. Welke soort maatregel is elk van deze vier: preventie, detectie, repressie of correctie?

| Maatregel | Soort |
| --- | --- |
| De virusscanner geeft alarm | |
| Een back-up terugzetten | |
| De computer van het netwerk halen | |
| Geen onbekende usb-sticks meer gebruiken | |

**b.** (uitleggen) Een risicoanalyse weegt kans en schade. Waarom doet een school eerst een back-upsysteem voordat ze een dure beveiliging tegen een kleine kans neemt?

.................................................................................................

## Wat snap je nog niet?

Schrijf één vraag op voor het begin van de volgende les.
