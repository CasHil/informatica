# Antwoorden Q2.3: Algoritmen die over mensen beslissen

De regel: score = 10 per verhuizing + 20 bij wisselend inkomen + 25 in wijk Zuid + 15 bij een eerder verbeterde fout. Vanaf 50 punten volgt extra controle.

## Ontdekking (slide 4)

| Aanvraag | Score | Uitkomst |
| --- | --- | --- |
| 2 verhuizingen, wisselend, Noord, geen fout | 40 | geen controle |
| 2 verhuizingen, wisselend, Zuid, geen fout | 65 | controle |
| 0 verhuizingen, vast, Zuid, geen fout | 25 | geen controle |
| 1 verhuizing, vast, Noord, geen fout | 10 | geen controle |
| 3 verhuizingen, wisselend, Noord, fout | 65 | controle |

## Opdracht 1

**a.** (T1) Ja. Niemand kijkt mee, het systeem beslist alleen.

**b.** (T1) Ja. De medewerker stempelt alleen: hij ziet geen dossier en mag niet afwijken. Zijn handeling is geen beslissing.

**c.** (T1) Nee. De medewerker leest het dossier, spreekt de aanvrager en wijkt echt af. Dat is betekenisvolle menselijke tussenkomst.

**d.** (I) In beslissende mate: de bank volgt de score vrijwel altijd. Dan telt de score zelf als besluit, want het is in de praktijk wat bepaalt of iemand een lening krijgt. Het Hof van Justitie van de EU oordeelde in 2023 (zaak C-634/21) dat het opstellen van zo'n score zelf een geautomatiseerd besluit kan zijn. Nakijken: de formulering, zie lesplan.

Veelgemaakte fout: "Er tekent iemand, dus nee." Het gaat erom of die mens kan afwijken en dat doet, niet of hij tekent.

## Opdracht 2

**a.** (T1) De brief beantwoordt geen van de vier vragen. Hij zegt alleen dat er controle komt en dat een score de reden is. Wie besliste staat er niet, de feiten ontbreken, de zwaarte (de grens) ontbreekt, en over wat Yara kan doen staat niets.

**b.** (T1) 3 verhuizingen = 30, wisselend inkomen = 20, wijk Noord = 0, eerder fout = 15. Samen 30 + 20 + 15 = 65 punten. Grens 50, dus controle.

**c.** (T2) Voorbeeld: "Uw aanvraag is geselecteerd voor extra controle. Dit besluit is genomen door een medewerker, met een score van het systeem als hulp. Bij uw aanvraag telden mee: 3 verhuizingen in twee jaar, een wisselend inkomen en een eerder verbeterde fout. Samen gaf dat 65 punten. Vanaf 50 punten controleren wij. Bent u het er niet mee eens, maak dan binnen zes weken bezwaar; een medewerker kijkt dan opnieuw."

Goed als: wie besliste (mens of systeem), de drie feiten, 65 punten met de grens 50 en de bezwaarroute met termijn staan erin. Veelgemaakte fout: de score noemen zonder grens, of een bezwaarroute zonder termijn.

## Opdracht 3

Bron: Autoriteit Persoonsgegevens (17 juli 2020), De verwerking van de nationaliteit van aanvragers van kinderopvangtoeslag; Parlementaire ondervragingscommissie Kinderopvangtoeslag (17 december 2020), Ongekend onrecht, Kamerstuk 35 510, nr. 2.

**a.** (T2) "Welke feiten telden mee?" en "Hoe zwaar?". Ouders kregen vaak geen duidelijke reden, dus die twee bleven onbeantwoord. Ook goed: "Wat kan ik doen?", als de leerling beredeneert dat zonder reden bezwaar maken lastig is.

**b.** (T2) Bijvoorbeeld uitleg (ouders kregen geen duidelijke reden) en herstel (ouders moesten grote bedragen terugbetalen en konden dat niet snel herstellen). Ook goed: een mens die echt meekijkt, als de leerling beredeneert dat niemand de score kritisch toetste.

**c.** (I) De organisatie die het model inzette, de Belastingdienst/Toeslagen. Een algoritme kun je niet aanspreken, aansprakelijk stellen of laten bijsturen; de organisatie die het inzet wel.

## Opdracht 4

**a.** (T1) Groter. Aan de start is het aandeel van Zuid 5 / (4 + 5) = 55,6%.

**b.** (T1) Uitvoer:

```
1 60.7
2 63.2
3 64.6
4 65.5
5 66.2
```

**c.** (T2) Met 50 en 50 wordt de uitvoer:

```
1 53.6
2 52.6
3 52.1
4 51.7
5 51.5
```

Het aandeel gaat richting 50%, het echte verschil is nul. Controles moeten dus niet naar de plek gaan waar eerder het meest is gevonden, maar zo verdeeld worden dat het beeld zich kan corrigeren (bijvoorbeeld een deel willekeurig).

**d.** (I) Het systeem ziet alleen wat het heeft gecontroleerd. Waar het meer controleert, vindt het meer, en dat lijkt dan een bewijs dat het gelijk had. Een mens die buiten het systeem kijkt (of een eerlijke willekeurige steekproef) kan dat doorbreken. Het is een voorbeeld van een terugkoppeling die zich versterkt.

## Opdracht 5

**a.** (I) Meer fouten gevonden in Zuid kan komen doordat Zuid eerder vaker is gecontroleerd. Wie meer controleert, vindt meer. De wijk zegt dan niets over hoe vaak mensen echt fouten maken, maar over waar het systeem keek.

**b.** (T2) Bijvoorbeeld:
- Mens: een medewerker met het dossier en de bevoegdheid om af te wijken beslist over elke extra controle.
- Uitleg: elke brief noemt de feiten, de punten per feit en de grens.
- Herstel: elke brief noemt bezwaar met termijn en een aanspreekpunt dat het besluit kan herzien.
Ook goed: een eis dat het systeem een deel van de controles willekeurig verdeelt (uit opdracht 4).

## Opdracht 6

(T2) Antwoorden verschillen per algoritme. Goed: organisatie, doel van het algoritme, en een eerlijke aanduiding van welke van de vier vragen het register beantwoordt (meestal: wie besliste en wat het doet; zelden: hoe zwaar). Nakijken: of het register het gekozen algoritme nog vermeldt.

## Exit-ticket

1. (R) Doel 1. Een mens telt niet als beslisser als hij alleen afstempelt: geen dossier, geen tijd of geen bevoegdheid om af te wijken. Veelgemaakte fouten: "als er software bij is" of "als de score hoog is".
2. (R) Doel 2. Twee van: wie besliste (mens of systeem), welke feiten telden mee, hoe zwaar telde elk feit, wat de burger kan doen. Veelgemaakte fouten: "de score" of "de reden" als antwoord, zonder feiten of zwaarte.
3. (R) Doel 3. De organisatie die het systeem inzet. De burger kan uitleg of inzage vragen, bezwaar maken, naar de rechter, of een klacht indienen bij de Autoriteit Persoonsgegevens. Veelgemaakte fouten: "de leverancier" of "het algoritme" als verantwoordelijke.
4. Geen label: eigen antwoord, gebruik het voor Q3.1.
