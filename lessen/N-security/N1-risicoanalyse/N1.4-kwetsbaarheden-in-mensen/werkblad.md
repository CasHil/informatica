# Werkblad N1.4: Kwetsbaarheden in mensen

Naam: ............................................  Klas: ..............

Alle bedrijven, namen en berichten in dit werkblad zijn verzonnen. Er komt geen echt bedrijf in voor.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

**De regel voor de kans.** Elke persoon heeft kans *p* om misleid te worden of een fout te maken. Bij *n* mensen is de kans dat minstens één misleid wordt:

kans = 1 − (1 − *p*)^*n*

Voorbeeld: p = 5% (0,05) en n = 10 geeft 1 − 0,95^10 = 0,401, dus 40,1%. Op een rekenmachine tik je `0,95 ^ 10` met de machtstoets.

## Opdracht 1: kans berekenen (havo: a, b en c; vwo: alleen c)

**a.** Een nepbericht gaat naar *n* mensen. Elke persoon klikt met kans 2% (p = 0,02). Vul in en rond af op één decimaal.

| n | 10 | 50 | 100 | 300 |
| --- | --- | --- | --- | --- |
| Kans dat niemand klikt | | | | |
| Kans dat minstens één klikt | | | | |

**b.** Vijf collega's, elk met kans 10% (p = 0,1) op een misser. Hoe groot is de kans dat minstens één een fout maakt?

**c.** Een school stuurt een nepbericht naar 600 mensen. Elke persoon klikt met kans 1%. Hoe groot is de kans dat minstens één klikt? Wat zegt dit over de zin "iedereen moet beter opletten"?

## Opdracht 2: soort en maatregel (havo: in de les; vwo: 2a en 2b klassikaal, 2c tot en met 2e huiswerk)

Soorten: **misleiding** (iemand zet je met opzet onder druk), **vergissing** (je wilt het goed doen en het gaat per ongeluk mis), **omweg** (je weet de regel en kiest een makkelijker weg). Vul voor elk geval de tabel in.

| Geval | Soort | Oorzaak | Maatregel die past | Maatregel die niet past |
| --- | --- | --- | --- | --- |
| **a. (ik doe)** Yara, nieuw in de bakkerij, krijgt een telefoontje van "de leverancier": het rekeningnummer voor de factuur is veranderd en ze moet vandaag nog betalen. | | | | |
| **b. (wij doen)** Sam geeft zijn wachtwoord aan Yara om sneller de kassa te openen. | | | | |
| **c. (jij doet)** Noor typt bij een betaling 5000 in plaats van 500. | | | | |
| **d.** Daan neemt de klantenlijst op een usb-stick mee naar huis, omdat inloggen op afstand niet werkt. | | | | |
| **e.** Een onbekende in een bedrijfsjas staat bij de balie en vraagt of Noor even haar laptop wil ontgrendelen "voor een update". | | | | |

## Opdracht 3: een dag in de bakkerij (vwo: a en b in de les; havo: a als huiswerk)

> Het is vrijdag. Noor opent de bakkerij om 6:00 en logt in met het wachtwoord dat de hele winkel gebruikt; het staat op een briefje bij de kassa. Om 11:00 krijgt Daan een mail "van de eigenaar": hij moet vandaag nog cadeaukaarten kopen, want de eigenaar zit in een vergadering. Daan twijfelt, maar doet het toch. Om 16:55 stuurt Yara per ongeluk het bestelschema met alle klantadressen naar een leverancier. Om 17:30 ziet Sam dat de back-upschijf al een week niet is aangesloten. Hij zegt niets, want het was zijn taak.

**a.** Noem drie menselijke kwetsbaarheden uit het verhaal. Zet er de soort (misleiding, vergissing of omweg) en de oorzaak bij.

**b.** Kies bij elk van de drie een maatregel die bij de oorzaak past, en zeg bij één van de drie waarom "let beter op" niet genoeg is.

**c.** (extra) Sam zegt niets van de back-upschijf. Welke oorzaak zie je? Wat zou een bedrijf kunnen doen zodat mensen wel melden?

## Opdracht 4: het model onder de som (vwo: a en b in de les, c als huiswerk)

**a.** Elke persoon klikt met kans 5%. Vanaf hoeveel mensen is de kans op minstens één klik 50% of meer? Probeer eerst te schatten met de balken van de les, controleer dan met de rekenmachine of met Python.

**b.** Vanaf hoeveel mensen is die kans 90% of meer?

**c.** De som gaat ervan uit dat elke persoon dezelfde kans heeft en dat ze onafhankelijk van elkaar beslissen. Noem twee redenen waarom dat in een echt bedrijf niet klopt. Zeg bij elke reden of de echte kans op minstens één misser waarschijnlijk groter of kleiner is dan het model, met een zin uitleg.

## Opdracht 5: Python (huiswerk, computer, havo en vwo, ongeveer 15 minuten)

```python
def kans_minstens_een(kans, aantal):
    niemand = (1 - kans) ** aantal
    return 1 - niemand
```

**a.** (traceren) Voorspel wat `print(kans_minstens_een(0.05, 20))` geeft (reken eerst globaal met de balken). Typ de functie over en controleer.

**b.** (schrijven) Print met een `for`-lus over de lijst `[1, 2, 5, 10, 20, 50, 100]` het aantal mensen en de kans, afgerond op drie decimalen (`round(..., 3)`). Klopt het met de balken uit de les?

**c.** (schrijven, extra) Schrijf een `while`-lus die het kleinste aantal mensen zoekt waarbij de kans op minstens één misser minstens 0,5 is, als elke persoon 5% kans heeft. Begin bij 1 en tel op. Wat komt eruit? Doe hetzelfde voor 1% kans en 90%.

Schrijf nooit een echt wachtwoord of echte gegevens in je programma.

## Wat snap je nog niet?

Schrijf één vraag op voor het begin van de volgende les.
