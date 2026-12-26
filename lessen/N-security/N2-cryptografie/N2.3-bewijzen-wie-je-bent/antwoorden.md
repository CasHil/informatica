# Antwoorden N2.3: Digitaal bewijzen wie je bent

Alle hashes en stempels zijn berekend met Python 3 (`hashlib.sha256`, `hmac`, eerste 8 tekens).

## Opdracht 1: Kies samen

**a.** (T1) Een handtekening. De maker sluit de hash van de update af met zijn private sleutel; jij controleert met zijn publieke sleutel. Zo weet je dat hij van de maker komt en niet is veranderd. (Een certificaat erbij zegt dat het publieke slot echt bij de maker hoort.)

**b.** (T1) Het open slot bij schoolportaal.example: een **certificaat**. Inloggen zonder geheim te sturen: **uitdaging en antwoord**.

## Opdracht 2: Maak een stempel in Python

**a.** (T1) Anders. Uitvoer: `aa129398` en `930ff23b`.

**b.** (T1) De tekst `kersen-42Betaal Noor 5 euro`: het geheim en het bericht aan elkaar, zonder spatie ertussen. Daarvan wordt de hash genomen.

**c.** (T1) `print(stempel(geheim, "Betaal Daan 5 euro"))` geeft `81c87dd5`. Heel anders dan `aa129398`: één ander woord in het bericht geeft een totaal andere hash.

**d.** (T2)

```python
def controleer(geheim, bericht, gegeven):
    return stempel(geheim, bericht) == gegeven

print(controleer(geheim, "Betaal Noor 5 euro", "aa129398"))
print(controleer(geheim, "Betaal Noor 500 euro", "aa129398"))
```

Uitvoer: `True` en `False`. Elke vorm met `return` en een vergelijking is goed.

**e.** (T1) `stempel(geheim, "Betaal Noor 500 euro")` geeft `8d34d6fa`.

**f.** (T2) Wie het geheim kent, kan een geldig stempel maken. Noor kent het geheim om te kunnen controleren, en kan dus ook vervalsen. Daarom is een gedeeld geheim niet genoeg voor een handtekening: je wilt dat iedereen kan controleren en alleen Sam kan maken (twee sleutels).

**g.** (vwo, T1) `hmac.new(geheim.encode(), "Betaal Noor 5 euro".encode(), "sha256").hexdigest()[:8]` geeft `86ba4d7c`, dus niet hetzelfde als `aa129398`.

**h.** (vwo, I) Een HMAC is een bewezen manier om een hash en een geheim te combineren. Bij `hash(geheim + bericht)` kan bij sommige hashfuncties (waaronder SHA-256) iemand die het stempel kent, tekst achter het bericht plakken en een nieuw geldig stempel maken zonder het geheim te kennen (lengte-uitbreiding). De leerling hoeft de details niet te geven; "een HMAC is veiliger gebouwd" met een bron is genoeg. Bron: H. Krawczyk, M. Bellare & R. Canetti (1997), HMAC: Keyed-Hashing for Message Authentication, RFC 2104; NIST FIPS 198-1.

## Opdracht 3: Kijk een handtekening na

**a.** (T1)

| ontvangen bericht | gelijk of anders | geldig of ongeldig |
| --- | --- | --- |
| Betaal Noor 5 euro | gelijk | geldig |
| Betaal Noor 50 euro | anders | ongeldig |
| Betaal Noor 5 euro. | anders | ongeldig |
| Betaal noor 5 euro | anders | ongeldig |

Eén extra teken, een punt of een hoofdletter is genoeg voor een andere hash.

**b.** (T2) De handtekening bevat de hash van het oorspronkelijke bericht. Bij een ander bericht rekent Noor een andere hash uit; die is niet gelijk aan de hash uit de handtekening. Eve kan geen nieuwe handtekening maken, want daarvoor heeft ze Sams private sleutel nodig.

**c.** (T1)

| | Sam | Noor | Eve |
| --- | --- | --- | --- |
| Kan de handtekening maken | ja | nee | nee |
| Kan de handtekening controleren | ja | ja | ja |

Sam kan zijn eigen handtekening ook controleren met zijn publieke sleutel. Iedereen die de publieke sleutel heeft, kan controleren: ook Eve. Dat is niet erg: controleren is geen geheim.

## Opdracht 4: Volg een keten van certificaten

**a.** (T1) winkel-b.example en bank-inlog.example. Bij winkel-b.example eindigt de keten bij Root C, en die staat niet in het apparaat van Noor. Bij bank-inlog.example heeft de site zichzelf ondertekend, dus er is geen vertrouwde partij in de keten. winkel-a.example en school.example zijn vertrouwd, want hun keten eindigt bij Root A en Root B.

**b.** (T2) Een root wordt zo weinig mogelijk gebruikt en kan daardoor extra veilig bewaard worden. Een tussenpartij doet het dagelijks werk. Gaat er bij een tussenpartij iets mis, dan kan alleen die worden uitgesloten, zonder de root te vervangen. Ook is het te veel werk voor één partij om alle sites van de wereld na te kijken.

**c.** (vwo, I) De dief kan certificaten maken voor elke naam, ook voor een bank, en elke browser die Root A vertrouwt, accepteert ze. Dat is erger dan één gestolen sleutel van één site, want dan is alleen die site in gevaar.

**d.** (vwo, I) Browsers (en de root) moeten het certificaat van de tussenpartij intrekken en hem uit hun lijst halen; er zijn daarvoor lijsten van ingetrokken certificaten. In 2011 is een certificaatpartij in Nederland gehackt en daarna uit de lijsten van browsers gehaald. De leerling hoeft dit voorbeeld niet te kennen. Bron: Mozilla Foundation Security Advisory 2011-34 & 2011-35 (augustus/september 2011); Onderzoeksraad voor Veiligheid, Het DigiNotar-incident (2012).

**e.** (I) Je weet: de verbinding is versleuteld en niet veranderd, en de naam `nep-bank.example` klopt met het certificaat. Je weet niet: dat de site eerlijk is. Wie een naam heeft, kan een certificaat voor die naam krijgen, ook een oplichter voor zijn eigen naam. Het slotje bewijst de naam, niet het doel.

## Opdracht 5: Log in met uitdaging en antwoord in Python

**a.** (T1) Uitvoer:

```text
c607ceb5
False
True
```

`oud` is het antwoord op de uitdaging `8d3f21`. Bij een andere uitdaging (`c41f9a`) hoort een ander antwoord (`03f7e2f9`), dus `False`. Bij dezelfde uitdaging klopt hij, dus `True`.

**b.** (T2) Elke keer stuurt de server een nieuwe willekeurige uitdaging. Het oude antwoord hoort bij een andere uitdaging en klopt niet. Wie meeluistert, heeft er dus niets aan om een antwoord te bewaren (dit heet een herhalingsaanval, in het Engels replay).

**c.** (vwo, I) Bij een datalek vindt de aanvaller het geheim zelf, en kan hij overal als de gebruiker antwoorden maken.

**d.** (vwo, I) Een sleutelpaar laat de server alleen het open slot bewaren: dat lekken is niet erg, want controleren kan iedereen toch. De private sleutel blijft op het apparaat. (Vergelijk E2.3: ook daar bewaarde de site liever een hash dan het wachtwoord.)

## Opdracht 6: Vergelijk drie manieren van inloggen (extra)

**a.** (I) Vul de tabel in.

| manier | lek bij de site | neppe site (phishing) | apparaat kwijt |
| --- | --- | --- | --- |
| wachtwoord | hash, met zout: zwak wachtwoord toch te raden (E2.3); technisch | de gebruiker typt het zelf in: menselijk | niet van toepassing; je onthoudt het |
| wachtwoord en code uit sms | idem; de code zit niet in het lek | de gebruiker geeft ook de code: menselijk | zonder telefoon kom je er niet in: beschikbaarheid |
| passkey | alleen open sloten: nutteloos; technisch | het apparaat ondertekent de naam van de nepsite: werkt niet; technisch | je hebt een herstelmanier nodig (tweede apparaat of code): organisatorisch (N2.4) |

Een goed antwoord noemt per cel wat er misgaat en of dat techniek, mens of organisatie is. Er zijn geen exacte woorden nodig.

**b.** (I) Ja. Een passkey beschermt alleen het inloggen. Voorbeelden: schadelijke software op het apparaat die meedoet nadat je bent ingelogd, iemand die je ontgrendelde telefoon pakt, of een oplichter die via de herstelprocedure van de site een eigen sleutel laat toevoegen. Een goed antwoord noemt een aanval en zegt waarom de handtekening onder de uitdaging daar niets aan doet.

## Het exit-ticket en de controlemomenten

**Controle 1 (slide 2).** C (de hash is totaal anders). **Controle 2 (slide 9).** A (maken: alleen Sam, controleren: iedereen). **Controle 3 (slide 11).** B (of een vertrouwde partij naam en slot heeft ondertekend). **Controle 4 (slide 13).** D (alleen het open slot van Noor). **Controle 5 (slide 15).** 1: certificaat. 2: uitdaging en antwoord.

**Het exit-ticket.** Goede antwoorden:

1. (T1) De hash van het ontvangen bericht is anders dan de hash in de handtekening. Dus ongeldig. Veelgemaakte fouten: "de handtekening klopt nog" en "Eve moet zelf een handtekening maken".
2. (R) De naam, het open slot van die naam en de handtekening van een partij die je vertrouwt (een keten tot een partij die al in je apparaat staat). Veelgemaakte fouten: "het wachtwoord van de site" en "een bewijs dat de site veilig is".
3. (T2) De server stuurt een willekeurige uitdaging, het apparaat ondertekent hem met de private sleutel (die blijft op het apparaat), de server controleert met het open slot. Er gaat alleen een handtekening over de lijn, geen geheim. Veelgemaakte fouten: "het wachtwoord, versleuteld" en "de private sleutel gaat naar de server".
4. Geen label. Eigen vraag. Als veel leerlingen schrijven dat een certificaat "zegt dat de site veilig is": terug naar opdracht 4e.
