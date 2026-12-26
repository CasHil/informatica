# Antwoorden N1.4: Kwetsbare mensen: phishing en andere trucs

Alle getallen zijn met Python nagerekend. Formule: kans = 1 min (1 min p) tot de macht n.

## Opdracht 1

**a.** (T1) p = 0,02.

| n | 10 | 50 | 100 | 300 |
| --- | --- | --- | --- | --- |
| Kans dat niemand klikt | 81,7% | 36,4% | 13,3% | 0,2% |
| Kans dat minstens één klikt | 18,3% | 63,6% | 86,7% | 99,8% |

(0,98^10 = 0,817; 0,98^50 = 0,364; 0,98^100 = 0,133; 0,98^300 = 0,0023.) Zelfs bij 2% per persoon is de kans bij 100 mensen meer dan 86%.

**b.** (T1) 1 min 0,9^5 = 1 min 0,59049 = 0,40951, dus ongeveer 41%. Bij vijf mensen is de kans dus al bijna 4 op de 10, ook als elk persoon "maar" 10% kans heeft.

**c.** (T2) 1 min 0,99^600 = 0,9976, dus ongeveer 99,8%.

**d.** (I) Zelfs als iedereen heel goed oplet (1 op 100) is het vrijwel zeker dat iemand klikt. "Iedereen moet beter opletten" verlaagt de kans per persoon, maar bij een grote groep blijft de kans op minstens één misser groot. De oplossing is een systeem dat één misser opvangt.

## Opdracht 2

| Geval | Soort | Oorzaak | Maatregel die past | Maatregel die niet past |
| --- | --- | --- | --- | --- |
| **a.** (T1) Telefoontje "de leverancier" | Misleiding | Haast ("vandaag nog") en autoriteit ("de leverancier") | Terugbellen via het bekende nummer uit het contract; een wijziging van een rekeningnummer pas na akkoord van een tweede persoon (vierogenprincipe) | Alleen een training "wees alert" |
| **b.** (T1) Wachtwoord delen | Omweg | De veilige weg (zelf inloggen) kost te veel tijd | Snel inloggen met een eigen pasje of vingerafdruk, en een eigen account per medewerker | Een mail met "het mag niet" |
| **c.** (T1) 5000 in plaats van 500 | Vergissing | Haast, geen controle | Het scherm toont het bedrag nog een keer ter bevestiging; een tweede persoon keurt grote bedragen goed | "Let beter op" |
| **d.** (T1) Klantenlijst op usb-stick | Omweg | De veilige weg (inloggen op afstand) werkt niet | Zorg dat inloggen op afstand werkt; als een stick toch moet, versleuteld (E2.3) | Een verbod op usb-sticks, want dan kiest Daan een andere omweg |
| **e.** (T2) Onbekende "voor een update" | Misleiding | Autoriteit (bedrijfsjas) en een goede reden (update) | Laptop vergrendeld laten, vragen wie het is en ICT-beheer zelf bellen; melden | Het toch even doen "omdat hij vriendelijk is" |

Veelgemaakte fouten:

- Bij 2c noemt de leerling misleiding: er is niemand die Noor misleidde. Vraag: "Wie zette haar onder druk?"
- Bij 2b noemt de leerling vergissing: Sam deed het met opzet. Vraag: "Wist hij dat het niet mocht?"
- Bij maatregelen: "een strenger verbod" is bij een omweg meestal contraproductief, want de omweg blijft nodig voor de gebruiker.

## Opdracht 3

**a.** (T2) en **b.** (T2): vier kwetsbaarheden zijn mogelijk; de leerling kiest er drie.

| Wat | Soort | Oorzaak | Maatregel die past |
| --- | --- | --- | --- |
| Het gedeelde wachtwoord op een briefje | Omweg | Eén gedeeld wachtwoord is het makkelijkst voor het team | Een eigen account per medewerker met snel inloggen (pasje), een wachtwoordmanager |
| De mail "van de eigenaar" om cadeaukaarten te kopen | Misleiding | Autoriteit en haast | De afspraak dat betalingen en cadeaukaarten alleen na akkoord van een tweede persoon of na terugbellen; Daan hoeft de twijfel niet alleen te dragen |
| Het bestelschema met klantadressen naar een leverancier | Vergissing | Haast op vrijdag 16:55; verkeerde ontvanger | Waarschuwing bij externe ontvangers, mail even vasthouden, bijlagen met klantgegevens met een tweede paar ogen |
| De back-upschijf is niet aangesloten en Sam zegt niets | Vergissing (de schijf) en schaamte (niet melden) | Het was zijn taak, hij voelt zich schuldig | Een afspraak dat melden veilig is en niet bestraft wordt; de back-up meldt zelf als hij mist (F4.1, schaamte) |

**c.** (I) "Let beter op" helpt niet bij de vergissing van Yara (of die van Daan in de les), want bij elke mail blijft er kans op een fout (zie de balken en opdracht 1). Een goed antwoord zegt dat het systeem de fout moet opvangen.

**d.** (I) Schaamte: het was zijn taak, en hij voelt zich schuldig.

**e.** (I) Melden veilig maken: geen straf voor iemand die zegt dat er iets mis is, en een afspraak dat een melding een bedankje krijgt. Dit hoort bij F4.1 (schaamte).

## Opdracht 4 (vwo)

**a.** (T2) 14 mensen: 1 min 0,95^14 = 0,512; bij 13 mensen is het 0,487.

**b.** (T2) 45 mensen: 1 min 0,95^45 = 0,9006; bij 44 mensen is het 0,8953.

**c.** en **d.** (I) Voorbeelden van goede antwoorden (twee zijn genoeg), elk met de richting van de echte kans:

- Niet iedereen heeft dezelfde kans: iemand die veel haast heeft of toegang tot geld heeft, heeft een grotere kans, en een aanvaller kiest vaak juist die mensen. Dan is de echte kans op minstens één misser groter dan het model met gemiddeld 5%.
- Mensen beslissen niet onafhankelijk: collega's waarschuwen elkaar ("kreeg jij dit ook?"). Na de eerste melding daalt de kans bij de rest. De echte kans is dan kleiner dan het model.
- De aanvaller stuurt vaak meerdere berichten, op een moment waarop iedereen haast heeft (vrijdagmiddag). Dan is de echte kans groter.
- Een klik leidt niet altijd tot schade. Het model rekent met klikken, niet met schade; het gevolg (de schade) komt in N1.5.

## Opdracht 5

```python
def kans_minstens_een(kans, aantal):
    niemand = (1 - kans) ** aantal
    return 1 - niemand
```

**a.** (T1) `0.6415140775914581` (ongeveer 64%). Een globale schatting uit de balken van de les: tussen de 10 mensen (40%) en 50 mensen (92%), dus ongeveer 64% is plausibel.

**b.** (T1) `niemand` is 0,95 × 0,95 = 0,9025 (in Python `0.9025`; de computer kan een staartje geven). De functie geeft dan 1 − 0,9025 = 0,0975, dus 9,75%. Veelgemaakt: 0,05 × 2 = 0,1.

**c.** (T1) `print(kans_minstens_een(0.01, 600))` geeft ongeveer `0.9976`: 99,8%, dezelfde uitkomst als bij 1c.

**d.** (T2)

```python
for aantal in [1, 2, 5, 10, 20, 50, 100]:
    print(aantal, round(kans_minstens_een(0.05, aantal), 3))
```

Uitvoer: `1 0.05`, `2 0.098`, `5 0.226`, `10 0.401`, `20 0.642`, `50 0.923`, `100 0.994`. Dat komt overeen met de balken (5,0%; 9,8%; 22,6%; 40,1%; 64,2%; 92,3%; 99,4%).

**e.** (T2) Voorbeeld:

```python
aantal = 1
while kans_minstens_een(0.05, aantal) < 0.5:
    aantal = aantal + 1
print(aantal)
```

Uitvoer: 14.

**f.** (T2) Met `kans_minstens_een(0.01, aantal) < 0.9` komt er 230 uit (bij 229 is de kans 89,99%, bij 230 90,09%).

**g.** (I) Volgens de formule niet: `(1 - p) ** n` wordt heel klein, maar nooit 0, dus de kans blijft onder 100%. Python print bij `kans_minstens_een(0.05, 10000)` toch `1.0`. De rest (ongeveer 1,7 · 10^-223) kan de computer nog opslaan. Maar 1 min zo'n klein getal ligt zo dicht bij 1 dat Python het afrondt op 1.0. Echt 100% wordt het nooit.

## Exit-ticket

1. (T1) 1 min 0,98^30 = 0,4545, dus ongeveer 45%. (Doel 1.) Veelgemaakte fouten: 2% (de kans van één persoon), 60% (2% dertig keer opgeteld) en 55% (het antwoord op de omgekeerde vraag: niemand klikt).
2. (T2) Omweg: inloggen vanuit huis is te lastig. Maatregel: zorg dat veilig inloggen op afstand makkelijk werkt. Geen goed antwoord: "verbied het". (Doel 2 en 3.) Veelgemaakte fouten: "vergissing" of "misleiding" als soort (hij wist dat het niet mocht), en "let beter op" of een verbod als maatregel.
3. (I) Elke persoon houdt kans op een fout. Bij veel mensen of veel mails is er altijd minstens één misser. Het systeem moet de fout dus opvangen (waarschuwing, uitstel, tweede paar ogen). (Doel 3.) Veelgemaakte fouten: "omdat mensen dom zijn" (de kans is een eigenschap van de situatie) en "omdat een training te duur is" (het antwoord noemt de kans niet).
4. Eigen antwoord, geen label. Gebruik de antwoorden bij het sorteren van de briefjes op vraag 1 en 3.
