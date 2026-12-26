# Werkblad N1.4: Kwetsbare mensen: phishing en andere trucs

Naam: ............................................  Klas: ..............

De bedrijven, namen en berichten op dit werkblad bestaan niet echt. Er komt geen echt bedrijf in voor.

> **De regel voor de kans.** Elke persoon heeft kans *p* om misleid te worden of een fout te maken. Bij *n* mensen is de kans dat minstens één misleid wordt:
>
> kans = 1 − (1 − *p*)^*n*
>
> Voorbeeld: p = 5% (0,05) en n = 10 geeft 1 − 0,95^10 = 0,401, dus 40,1%. Op een rekenmachine tik je `0,95 ^ 10` met de machtstoets.

## Opdracht 1: de kans op minstens één misser berekenen

**a.** Een nepbericht gaat naar *n* mensen. Elke persoon klikt met kans 2% (p = 0,02). Vul de tabel in en rond af op één decimaal.

| n | 10 | 50 | 100 | 300 |
| --- | --- | --- | --- | --- |
| Kans dat niemand klikt | | | | |
| Kans dat minstens één klikt | | | | |

**b.** Vijf collega's hebben elk kans 10% (p = 0,1) op een misser. Bereken de kans dat minstens één van hen een fout maakt. ........

**c.** Een school stuurt een nepbericht naar 600 mensen. Elke persoon klikt met kans 1%. Bereken de kans dat minstens één klikt. ........

**d.** Wat zegt je antwoord bij c over de zin "iedereen moet beter opletten"? ........

## Opdracht 2: de soort fout en een maatregel kiezen

> **Drie soorten menselijke fouten.**
>
> - **Misleiding:** iemand zet je met opzet onder druk.
> - **Vergissing:** je wilt het goed doen en het gaat per ongeluk mis.
> - **Omweg:** je kent de regel en kiest een makkelijker weg.
>
> De **oorzaak** is waarom het gebeurt, bijvoorbeeld haast, druk of gemak.

Vul voor elk geval de tabel in.

| Geval | Soort | Oorzaak | Maatregel die past | Maatregel die niet past |
| --- | --- | --- | --- | --- |
| **a.** Yara, nieuw in de bakkerij, krijgt een telefoontje van "de leverancier": het rekeningnummer voor de factuur is veranderd en ze moet vandaag nog betalen. | | | | |
| **b.** Sam geeft zijn wachtwoord aan Yara om sneller de kassa te openen. | | | | |
| **c.** Noor typt bij een betaling 5000 in plaats van 500. | | | | |
| **d.** Daan neemt de klantenlijst op een usb-stick mee naar huis, omdat inloggen op afstand niet werkt. | | | | |
| **e.** Een onbekende in een bedrijfsjas staat bij de balie en vraagt of Noor even haar laptop wil ontgrendelen "voor een update". | | | | |

## Opdracht 3: zwakke plekken zoeken in een dag in de bakkerij

Het is vrijdag. Noor opent de bakkerij om 6:00 en logt in met het wachtwoord dat de hele winkel gebruikt; het staat op een briefje bij de kassa. Om 11:00 krijgt Daan een mail "van de eigenaar": hij moet vandaag nog cadeaukaarten kopen, want de eigenaar zit in een vergadering. Daan twijfelt, maar doet het toch. Om 16:55 stuurt Yara per ongeluk het bestelschema met alle klantadressen naar een leverancier. Om 17:30 ziet Sam dat de back-upschijf al een week niet is aangesloten. Hij zegt niets, want het was zijn taak.

**a.** Noem drie menselijke kwetsbaarheden uit het verhaal, elk met de soort en de oorzaak. ........

**b.** Kies bij elk van de drie een maatregel die bij de oorzaak past. ........

**c.** Leg bij één van de drie uit waarom "let beter op" niet genoeg is. ........

**d.** (extra) Sam zegt niets over de back-upschijf. Welke oorzaak zie je? ........

**e.** (extra) Wat kan een bedrijf doen zodat mensen zoiets wel melden? ........

## Opdracht 4: het model achter de som onderzoeken (vwo)

**a.** Elke persoon klikt met kans 5%. Vanaf hoeveel mensen is de kans op minstens één klik 50% of meer? Schat eerst met de balken van de les en controleer daarna met de rekenmachine of met Python. ........

**b.** Vanaf hoeveel mensen is die kans 90% of meer? ........

De som gaat ervan uit dat elke persoon dezelfde kans heeft en dat iedereen onafhankelijk beslist.

**c.** Noem twee redenen waarom dat in een echt bedrijf niet klopt. ........

**d.** Zeg bij elke reden of de echte kans op minstens één misser waarschijnlijk groter of kleiner is dan het model, met een zin uitleg. ........

## Opdracht 5: de kans uitrekenen met Python

Deze opdracht maak je thuis, op de computer. Schrijf nooit een echt wachtwoord of echte gegevens in je programma.

```python
def kans_minstens_een(kans, aantal):
    niemand = (1 - kans) ** aantal
    return 1 - niemand
```

**a.** Voorspel wat `print(kans_minstens_een(0.05, 20))` geeft; reken eerst globaal met de balken. Typ de functie over en controleer je voorspelling. ........

**b.** Wat is de waarde van `niemand` en wat geeft de functie als `kans` 0.05 is en `aantal` 2? ........

**c.** Verander de aanroep zodat je opdracht 1c uitrekent (1% en 600 mensen). Komt hetzelfde eruit als bij 1c? ........

**d.** Print met een `for`-lus over de lijst `[1, 2, 5, 10, 20, 50, 100]` het aantal mensen en de kans, afgerond op drie decimalen (`round(..., 3)`). Vergelijk met de balken uit de les. ........

**e.** (extra) Schrijf een `while`-lus die het kleinste aantal mensen zoekt waarbij de kans op minstens één misser minstens 0,5 is, als elke persoon 5% kans heeft. Begin bij 1 en tel op. Wat komt eruit? ........

**f.** (extra) Pas je lus aan voor 1% kans per persoon en een grens van 90%. Wat komt eruit? ........

## Wat snap je nog niet?

Schrijf één vraag op voor het begin van de volgende les.
