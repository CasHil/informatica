# Werkblad N2.3: Bewijzen wie je bent

Naam: ............................................  Klas: ..............

Alle namen, berichten, sites en bedragen in dit werkblad zijn verzonnen. Je probeert niets uit op een echt systeem.

**Woorden van vandaag**

| Woord | Wat het betekent |
| --- | --- |
| handtekening | de hash van een bericht, afgesloten met de private sleutel van de maker; iedereen controleert hem met de publieke sleutel |
| certificaat | een handtekening van een partij die je vertrouwt onder een naam en een open slot; het zegt: dit slot hoort bij die naam |
| keten | certificaat onder certificaat, tot een partij die al in je apparaat staat |
| uitdaging en antwoord | de server stuurt een willekeurig getal, het apparaat ondertekent het met de private sleutel; er gaat geen geheim over de lijn (zo werkt een passkey) |

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

**Drie vragen bij elke situatie:**

1. Gaat het om van wie het komt en of het veranderd is? Dan een handtekening.
2. Gaat het om van wie een open slot is? Dan een certificaat.
3. Gaat het om inloggen zonder geheim te sturen? Dan uitdaging en antwoord.

## Opdracht 1: samen kiezen

**a.** Je downloadt een update. Je wilt weten: komt hij van de maker, en is hij niet veranderd? Wat gebruik je?

...............................................................

**b.** Kies per situatie: handtekening, certificaat of uitdaging en antwoord.

| situatie | keuze |
| --- | --- |
| Dit open slot hoort bij schoolportaal.example | |
| Inloggen, zonder een geheim te sturen | |

## Opdracht 2: een stempel in Python (huiswerk, computer)

Thonny is een voorbeeld; elke Python-omgeving werkt.

```python
import hashlib

def stempel(geheim, bericht):
    tekst = geheim + bericht
    return hashlib.sha256(tekst.encode()).hexdigest()[:8]

geheim = "kersen-42"
print(stempel(geheim, "Betaal Noor 5 euro"))
print(stempel(geheim, "Betaal Noor 50 euro"))
```

**a.** (traceren) Voorspel: zijn de twee uitvoerregels gelijk of anders? Typ de code en controleer. Schrijf de uitvoer op.

**b.** (schrijven) Schrijf een functie `controleer(geheim, bericht, gegeven)` die `True` geeft als het gegeven stempel klopt, en anders `False`. Test hem met `"Betaal Noor 5 euro"` en het stempel dat je bij a vond, en daarna met `"Betaal Noor 500 euro"` en hetzelfde stempel.

**c.** (schrijven) Eve kent het geheim niet. Noor kent het wel. Maak met `stempel` een geldig stempel voor `"Betaal Noor 500 euro"`. Wat zegt dit over wie een stempel kan maken?

**d. (vwo)** (uitleggen) In de praktijk gebruikt men `hmac` in plaats van `hash(geheim + bericht)`. Voeg toe: `import hmac` en `hmac.new(geheim.encode(), bericht.encode(), "sha256").hexdigest()[:8]`. Geeft dat hetzelfde stempel als `stempel`? Zoek op waarom `hmac` beter is (nakijken: lengteuitbreiding).

## Opdracht 3: een handtekening nakijken

Sam heeft het bericht "Betaal Noor 5 euro" ondertekend. In de handtekening zit de hash 48719fa9 (afgesloten met Sams private sleutel). Noor ontvangt vier berichten en maakt van elk zelf de hash.

**a.** Vul in: gelijk of anders, en geldig of ongeldig.

| ontvangen bericht | hash die Noor berekent | hash uit de handtekening | gelijk of anders | geldig of ongeldig |
| --- | --- | --- | --- | --- |
| Betaal Noor 5 euro | 48719fa9 | 48719fa9 | | |
| Betaal Noor 50 euro | 460f1d7c | 48719fa9 | | |
| Betaal Noor 5 euro. | 4300d00f | 48719fa9 | | |
| Betaal noor 5 euro | 7c75dbde | 48719fa9 | | |

**b.** Eve heeft Sams handtekening afgeluisterd. Ze wil hem onder een ander bericht zetten. Waarom werkt dat niet? Gebruik het woord hash.

...............................................................

**c.** Vul in wie wat kan.

| | Sam | Noor | Eve |
| --- | --- | --- | --- |
| Kan de handtekening maken (heeft de private sleutel van Sam) | | | |
| Kan de handtekening controleren (heeft de publieke sleutel van Sam) | | | |

## Opdracht 4: een keten van certificaten

In het apparaat van Noor staan twee partijen die ze vertrouwt: Root A en Root B. Dit zijn vier sites.

| site | certificaat ondertekend door | die partij is ondertekend door |
| --- | --- | --- |
| winkel-a.example | Tussenpartij X | Root A |
| winkel-b.example | Tussenpartij Y | Root C |
| bank-inlog.example | zichzelf | |
| school.example | Tussenpartij Z | Root B |

**a.** Bij welke sites krijgt Noor een waarschuwing? Schrijf op waarom.

...............................................................

**b.** Waarom ondertekent Root A niet zelf alle sites, maar een paar tussenpartijen?

...............................................................

**c. (vwo)** De private sleutel van Tussenpartij X wordt gestolen. Wat kan de dief nu doen? Waarom is dat erger dan een gestolen sleutel van één site, en wat moeten de browsers doen?

...............................................................

**d.** Het slotje staat in de adresbalk bij `nep-bank.example`. Wat weet je dan wel, en wat niet?

...............................................................

## Opdracht 5: uitdaging en antwoord in Python (huiswerk, computer)

De server en het apparaat delen hier een geheim (`kersen-42`) om de code kort te houden. Een echte passkey gebruikt een sleutelpaar, zoals op slide 12.

```python
import hmac

geheim = b"kersen-42"

def antwoord(uitdaging):
    return hmac.new(geheim, uitdaging.encode(), "sha256").hexdigest()[:8]

def controleer(uitdaging, gegeven):
    return gegeven == antwoord(uitdaging)

oud = antwoord("8d3f21")
print(oud)
print(controleer("c41f9a", oud))
print(controleer("8d3f21", oud))
```

**a.** (traceren) Voorspel de drie regels uitvoer. Typ de code en controleer.

**b.** (uitleggen) Een meeluisteraar bewaart `oud` en probeert dat antwoord de volgende keer. Waarom werkt dat niet?

**c. (vwo)** (uitleggen) Het geheim moet bij de server staan, om `controleer` te kunnen doen. Wat gaat er mis bij een datalek? Wat doet een sleutelpaar daar beter?

## Opdracht 6: extra, drie manieren van inloggen vergelijken

Vul de tabel in: wat kan er misgaan, en is dat een technisch of een menselijk probleem (N1)?

| manier | lek bij de site | neppe site (phishing) | apparaat kwijt |
| --- | --- | --- | --- |
| wachtwoord | | | |
| wachtwoord en code uit sms | | | |
| passkey | | | |

## Exit-ticket (op een briefje)

1. Eve verandert één teken van een ondertekend bericht. Wat ziet Noor?
2. Wat zit er in een certificaat?
3. Waarom stuurt inloggen met een sleutelpaar geen geheim over de lijn?
4. Wat snap je nog niet helemaal?
