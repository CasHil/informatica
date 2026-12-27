# Toetsvragen N: Security

## N1.1-1 (T1, havo en vwo)

```python
onderdelen = [
    {"naam": "website", "ingang": True},
    {"naam": "opslag", "ingang": False},
    {"naam": "wifi", "ingang": True},
    {"naam": "printer", "ingang": True},
]
```

Schrijf code die telt hoeveel onderdelen een ingang zijn. Wat komt eruit?

### Antwoord

- (1) Een teller en een lus met `if o["ingang"]:`, of `sum(o["ingang"] for o in onderdelen)`.
- (1) 3

## N1.1-2 (T2, havo en vwo)

Een zwembad heeft een app om banen te reserveren. De beheerpagina heeft als wachtwoord `zwembad`. Iemand die altijd baan 1 wil, kan daar misbruik van maken. Noem het activum, de aanvaller met zijn motief, de kwetsbaarheid en de bedreiging.

### Antwoord

- (1) Activum: de reserveringen. Aanvaller: een zwemmer die altijd baan 1 wil.
- (1) Kwetsbaarheid: het wachtwoord is makkelijk te raden.
- (1) Bedreiging: iemand logt in en verandert of wist reserveringen van anderen.

## N1.1-3 (T1, havo en vwo)

Je ziet dat de site van je sportclub ledennummers in het adres zet. Je vermoedt dat je de gegevens van anderen ziet als je het nummer verandert. Een vriend zegt: "Probeer het even, dan weet je het zeker." Beoordeel dat. Wat doe je wel?

### Antwoord

- (1) Niet proberen: het is niet jouw systeem, en je zou gegevens van anderen bekijken.
- (1) Het vermoeden melden bij de club, met wat je zag.

## N1.1-4 (T1, havo en vwo)

Is dit een kwetsbaarheid of een bedreiging?

1. De software van de kassa is drie jaar niet bijgewerkt.
2. Iemand zet de kassa op slot en vraagt losgeld.

### Antwoord

- (1) 1: een kwetsbaarheid.
- (1) 2: een bedreiging.

## N1.2-1 (T1, havo en vwo)

Een systeem is 98 procent van de tijd beschikbaar. Hoeveel uur per jaar ligt het eruit? En hoeveel uur bij 99,5 procent? Een jaar heeft 8760 uur.

### Antwoord

- (1) 0,02 · 8760 = 175,2 uur.
- (1) 0,005 · 8760 = 43,8 uur.

## N1.2-2 (T2, havo en vwo)

Een meldkamer van de brandweer laat iedereen na één minuut opnieuw inloggen in het systeem met meldingen. Welke eigenschap gaat omhoog en welke kan omlaag? Leg allebei uit. Bedenk een verandering die het nadeel kleiner maakt.

### Antwoord

- (1) Vertrouwelijk gaat omhoog: niemand kan meekijken op een scherm dat openstaat.
- (1) Beschikbaar kan omlaag: bij spoed duurt het langer voor de melding open is.
- (1) Bijvoorbeeld inloggen met een pasje, of pas na tien minuten.

## N1.2-3 (R, havo en vwo)

Welke drie eigenschappen van gegevens wil je beveiligen? Zeg bij elk kort wat het betekent.

### Antwoord

- (1) Twee goed.
- (1) Alle drie goed: vertrouwelijk (alleen wie het mag, kan het zien), kloppend (niemand verandert het ongemerkt) en beschikbaar (het werkt als je het nodig hebt).

## N1.3-1 (T1, havo en vwo)

```python
uren = int(input("Hoeveel uur huur je de fiets? "))
print("Te betalen:", uren * 3)
```

Geef een invoer die het programma laat stoppen met een foutmelding. Geef ook een invoer die een raar bedrag geeft. Welke eigenschap wordt bij elk geraakt?

### Antwoord

- (1) Bijvoorbeeld `twee`: het programma stopt, dus beschikbaar wordt geraakt.
- (1) Bijvoorbeeld `-4`: het bedrag is -12, dus kloppend wordt geraakt.

## N1.3-2 (T2, havo en vwo)

Een programma vraagt hoeveel tickets iemand wil. Per persoon mogen het er 1 tot en met 8 zijn. Ga ervan uit dat `aantal` een heel getal is. Schrijf een controle in Python. Geef een gewone, een ongeldige en twee randwaarden om mee te testen.

### Antwoord

- (1) Bijvoorbeeld `if aantal < 1 or aantal > 8: print("Dat kan niet")`.
- (1) Gewoon: bijvoorbeeld 2. Ongeldig: bijvoorbeeld -3 of 100.
- (1) Rand: twee van 0, 1, 8 en 9.

## N1.3-3 (I, havo en vwo)

Een maker controleert in de app of een bedrag klopt, maar op de server niet. "Een gebruiker kan toch alleen de app gebruiken." Beoordeel dat en geef advies.

### Antwoord

- (1) Niet waar: iemand kan ook zelf een bericht naar de server sturen, zonder de app.
- (1) De server moet alle invoer zelf controleren.

## N1.4-1 (T1, havo en vwo)

De kans dat één medewerker op een nepmail klikt is 3 procent. Er werken 40 mensen. Hoe groot is de kans dat minstens één van hen klikt? Rond af op hele procenten.

### Antwoord

- (1) 1 - 0,97 tot de macht 40
- (1) Ongeveer 70 procent.

**Veelgemaakte fout.** 40 · 3 = 120 procent. Kansen mag je hier niet optellen.

## N1.4-2 (T1, havo en vwo)

Is dit misleiding, een vergissing of een omweg?

1. Iemand stuurt een lijst met cijfers per ongeluk naar de verkeerde klas.
2. Iemand zet een deur vast met een stoel, omdat het pasje vaak niet werkt.

### Antwoord

- (1) 1: een vergissing.
- (1) 2: een omweg.

## N1.4-3 (I, havo en vwo)

Verpleegkundigen plakken het wachtwoord op het scherm, want ze moeten het dertig keer per dag intypen. De directeur wil een strengere regel en een boete. Beoordeel dat plan en zeg wat mensen door de boete gaan doen. Geef een maatregel die beter past.

### Antwoord

- (1) Het is een omweg: de veilige weg is te lastig. Een boete neemt die oorzaak niet weg.
- (1) Mensen gaan het dan verbergen, en melden fouten minder snel.
- (1) Bijvoorbeeld inloggen met een pasje.

## N1.5-1 (T1, havo en vwo)

Een club scoort drie risico's met kans en gevolg van 1 tot 3: gestolen laptop (2 en 3), wachtwoord geraden (3 en 3) en bliksem in het clubhuis (1 en 2). Bereken elk risico en zet ze op volgorde.

### Antwoord

- (1) 6, 9 en 2.
- (1) Eerst het wachtwoord, dan de laptop, dan de bliksem.

## N1.5-2 (T2, havo en vwo)

Een webwinkel heeft een risico met kans 1 en gevolg 3: een brand in het magazijn. Bereken het risico. Kies uit verkleinen, vermijden, overdragen en accepteren, met een reden. Noem ook een voorbeeld van een van de andere keuzes.

### Antwoord

- (1) 3
- (1) Bijvoorbeeld overdragen: een verzekering betaalt de grote schade. Ook goed: verkleinen, met een reden.
- (1) Een goed voorbeeld van een andere keuze, bijvoorbeeld verkleinen met rookmelders.

## N1.5-3 (I, havo en vwo)

Een club geeft een risico een score van 6 en een ander een score van 3. De voorzitter zegt: "Het eerste is dus precies twee keer zo erg." Beoordeel dat. Waar is de score wel goed voor?

### Antwoord

- (1) Niet waar: de cijfers van 1 tot 3 zijn schattingen en geen metingen.
- (1) Om risico's te ordenen: wat pak je eerst aan?

## N1.5-4 (T1, havo en vwo)

Verkleinen, vermijden, overdragen of accepteren?

1. Een club zet een tweede stap op het inloggen.
2. Een club doet niets aan een heel klein risico, want de maatregel is te duur.

### Antwoord

- (1) 1: verkleinen.
- (1) 2: accepteren.

## N1.6-1 (T2, vwo)

In je eigen testwinkel kan een probe kortingscodes blijven raden. Je verandert de code: na 5 foute codes kan die klant geen code meer invullen. Hoe bewijs je dat het gat dicht is en dat er niets anders kapotging? Noem een nadeel van deze oplossing.

### Antwoord

- (1) Dezelfde probe opnieuw draaien: die moet na 5 pogingen stoppen.
- (1) Alle gewone tests opnieuw draaien: die moeten nog slagen.
- (1) Een nadeel, bijvoorbeeld: een klant die zich 5 keer vertypt, kan ook zijn goede code niet meer gebruiken.

## N1.6-2 (T1, vwo)

Op de pagina 'wachtwoord vergeten' vul je een mailadres in. Bij een onbekend adres staat er `dit adres heeft geen account`, bij een bekend adres `we sturen je een mail`. Wat verraadt dit scherm? Schrijf een betere melding op.

### Antwoord

- (1) Welke mailadressen een account hebben.
- (1) Eén melding voor allebei, bijvoorbeeld `als dit adres een account heeft, sturen we een mail`.

## N2.1-1 (T1, havo en vwo)

Versleutel `HOK` met het sleutelwoord `DEF`. De letter A schuift 0 plekken, B schuift 1 plek, enzovoort. Hoe krijgt de ontvanger het woord terug?

### Antwoord

- (1) H + 3 = K, O + 4 = S en K + 5 = P, dus `KSP`.
- (1) Elke letter evenveel plekken terugschuiven, met hetzelfde sleutelwoord.

## N2.1-2 (I, havo en vwo)

Iemand vervangt elke letter door een vast teken. "Er zijn miljarden keer miljarden sleutels, dus niemand kan dit kraken." Beoordeel dat.

### Antwoord

- (1) Niet waar: je hoeft niet alle sleutels te proberen.
- (1) Het patroon blijft: de letter die het vaakst voorkomt, wordt het teken dat het vaakst voorkomt.

## N2.1-3 (R, havo en vwo)

Een foto is versleuteld, maar je ziet nog de omtrek van een huis. Wat zegt dat over de versleuteling?

- A. De sleutel is te kort.
- B. De methode laat patronen zien en is niet goed.
- C. De foto is te groot.

### Antwoord

- (1) B

## N2.2-1 (T1, havo en vwo)

Een groep van 15 mensen wil onderling geheime berichten sturen. Hoeveel gedeelde sleutels zijn er nodig als elk tweetal een eigen sleutel heeft? Hoeveel sleutelparen als je met sleutelparen werkt?

### Antwoord

- (1) 15 · 14 / 2 = 105
- (1) 15

## N2.2-2 (T2, havo en vwo)

Je wilt een map van 3 GB met bouwtekeningen geheim sturen naar een architect die je nog nooit hebt ontmoet. Kies een gedeelde sleutel, een sleutelpaar of hybride. Leg uit hoe het gaat en noem een grens.

### Antwoord

- (1) Hybride.
- (1) Je stuurt met het open slot van de ander een nieuwe gedeelde sleutel. Daarmee versleutel je de map, want dat gaat snel.
- (1) Een grens, bijvoorbeeld: je moet zeker weten dat het open slot echt van de architect is.

## N2.2-3 (R, havo en vwo)

Welke van de twee sleutels van een sleutelpaar mag iedereen hebben? Wie heeft de andere?

### Antwoord

- (1) Het open slot (de publieke sleutel) mag iedereen hebben. De andere (de private sleutel) heeft alleen de eigenaar.

## N2.2-4 (T1, havo en vwo)

In een bedrijf werken 18 mensen. Elk tweetal heeft een eigen gedeelde sleutel. Er komt één collega bij. Hoeveel sleutels waren er, en hoeveel nieuwe zijn er nodig?

### Antwoord

- (1) 18 · 17 / 2 = 153
- (1) 18, een voor elke oude collega.

## N2.2-5 (I, havo en vwo)

Een club van 40 leden wil onderling geheime berichten sturen. Iemand zegt: "We geven iedereen hetzelfde sleutelpaar. Dan hebben we er één nodig in plaats van 40." Beoordeel dat. Wat gebeurt er als een lid de club verlaat?

### Antwoord

- (1) Geen goed idee: iedereen heeft dan dezelfde private sleutel, dus elk lid kan elk bericht lezen, ook een bericht voor één ander lid.
- (1) Wie weggaat, heeft de private sleutel nog en kan blijven meelezen, tot iedereen een nieuwe krijgt.

## N2.3-1 (T2, havo en vwo)

Een schaakclub stuurt een bestand met uitslagen rond. Leden willen zeker weten dat het van de club komt en dat niemand het veranderde. Welk middel gebruikt de club? Wat doet de club, en wat doet een lid om het te controleren?

### Antwoord

- (1) Een digitale handtekening.
- (1) De club sluit de hash van het bestand af met de private sleutel.
- (1) Een lid controleert die met de publieke sleutel van de club, en vergelijkt met de hash van het eigen bestand.

## N2.3-2 (I, havo en vwo)

"Er staat een slotje bij deze webwinkel, dus er zit een certificaat achter. Dan is de winkel eerlijk." Beoordeel dat. Wat bewijst het certificaat wel?

### Antwoord

- (1) Niet waar: ook een oplichter kan een certificaat krijgen voor zijn eigen naam.
- (1) Het bewijst dat je praat met de eigenaar van precies die sitenaam.

## N2.3-3 (R, havo en vwo)

Je logt in met uitdaging en antwoord. Wat stuurt de server, wat stuurt jouw apparaat terug, en wat gaat er niet over de lijn?

### Antwoord

- (1) De server stuurt een willekeurig getal, en jouw apparaat stuurt dat getal ondertekend terug.
- (1) Het geheim (de private sleutel) gaat niet over de lijn.

## N2.4-1 (T1, havo en vwo)

Een bedrijf maakt elke nacht om 1.00 uur een back-up. Om 15.00 uur crasht de server. Herstellen duurt 4 uur. Een uur verloren werk kost 100 euro en een uur stilstand 200 euro. Hoeveel uur werk is kwijt? Hoe groot is de schade?

### Antwoord

- (1) 14 uur.
- (1) 14 · 100 + 4 · 200 = 2200 euro.

## N2.4-2 (T2, havo en vwo)

Een fotograaf bewaart foto's op een laptop. Een clouddienst synchroniseert de map meteen. Overleven de foto's een gestolen laptop? En per ongeluk wissen? Verbeter de opzet, zodat de foto's allebei overleven.

### Antwoord

- (1) Gestolen laptop: ja, de foto's staan nog in de cloud.
- (1) Wissen: nee, de cloud wist mee.
- (1) Een kopie erbij die niet meeverandert, bijvoorbeeld een losse schijf op een andere plek, of oude versies bewaren.

## N2.4-3 (I, havo en vwo)

Een school maakt al drie jaar elke nacht een back-up. Niemand heeft ooit geprobeerd iets terug te zetten. De directeur zegt: "Wij zijn klaar voor een ramp." Beoordeel dat en geef advies.

### Antwoord

- (1) Dat is niet zeker: de back-up kan kapot zijn, of niemand weet hoe terugzetten moet.
- (1) Het terugzetten regelmatig oefenen, bijvoorbeeld elk jaar. Een draaiboek erbij is ook goed, maar niet nodig.

## N2.5-1 (T2, havo en vwo)

Vrijwilligers van een voedselbank delen één account om de lijst met klanten te bekijken. Beschrijf het risico met een score. Kies een technische en een organisatorische maatregel. Zeg bij een van de twee wat de grens is.

### Antwoord

- (1) Bijvoorbeeld: iemand die gestopt is, kan de adressen nog zien. Kans 2, gevolg 3, dus 6.
- (1) Technisch: een eigen account voor iedereen. Organisatorisch: een account sluiten als iemand stopt, met een naam erbij wie dat doet.
- (1) Een grens, bijvoorbeeld: iemand kan het eigen wachtwoord nog steeds delen.

## N2.5-2 (T1, havo en vwo)

Een risico heeft kans 3 en gevolg 3. Na een maatregel is de kans 1 en het gevolg nog steeds 3. Bereken de oude en de nieuwe score. Hoe heet wat er overblijft?

### Antwoord

- (1) 9 en 3.
- (1) Het restrisico.

## N2.6-1 (T1, vwo)

Neem p = 3, q = 17 en e = 3. Bereken n en phi. Laat zien dat d = 11 klopt. Versleutel m = 5.

### Antwoord

- (1) n = 51 en phi = 2 · 16 = 32.
- (1) 3 · 11 = 33 en 33 % 32 = 1.
- (1) 5 tot de macht 3 is 125, en 125 % 51 = 23.

## N2.6-2 (T2, vwo)

Bij RSA zijn n en e openbaar. Wat moet iemand doen om uit n en e de private sleutel d te vinden? Doe het voor n = 35 en e = 5. Waarom lukt dit niet bij een echte sleutel?

### Antwoord

- (1) n ontbinden: 35 = 5 · 7, dus phi = 4 · 6 = 24.
- (1) d = 5, want 5 · 5 = 25 en 25 % 24 = 1.
- (1) Een echte n is het product van twee heel grote priemgetallen. Ontbinden kost dan te veel werk.
