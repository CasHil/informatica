# Werkblad N2.3: Digitaal bewijzen wie je bent

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt uit hoe je online bewijst dat iets echt van iemand komt.

Je probeert niets uit op een echt systeem.

> **Woorden van vandaag**
>
> | Woord | Wat het betekent |
> | --- | --- |
> | open slot en eigen sleutel | open slot = publieke sleutel; eigen sleutel = private sleutel |
> | handtekening | de hash van een bericht, afgesloten met de private sleutel van de maker; iedereen controleert hem met de publieke sleutel |
> | certificaat | een handtekening van een partij die je vertrouwt onder een naam en een open slot; het zegt: dit slot hoort bij die naam. Het slotje in je browser betekent: dit certificaat klopt |
> | keten | certificaat onder certificaat, tot een partij die al in je apparaat staat |
> | uitdaging en antwoord | de server stuurt een willekeurig getal, het apparaat ondertekent het met de private sleutel; er gaat geen geheim over de lijn (zo werkt een passkey, inloggen zonder wachtwoord) |

> **Drie vragen bij elke situatie**
>
> 1. Gaat het om van wie het komt en of het veranderd is? Dan een handtekening.
> 2. Gaat het om van wie een open slot is? Dan een certificaat.
> 3. Gaat het om inloggen zonder geheim te sturen? Dan uitdaging en antwoord.

## Opdracht 1: Kies samen

**a.** Je downloadt een update en wilt weten of hij van de maker komt en niet veranderd is. Wat gebruik je?

...............................................................

**b.** Kies per situatie: handtekening, certificaat of uitdaging en antwoord.

| situatie | keuze |
| --- | --- |
| Dit open slot hoort bij schoolportaal.example | |
| Inloggen, zonder een geheim te sturen | |

## Opdracht 2: Maak een stempel in Python

Je hebt een computer met Python nodig, bijvoorbeeld Thonny.

```python
import hashlib

def stempel(geheim, bericht):
    tekst = geheim + bericht
    return hashlib.sha256(tekst.encode()).hexdigest()[:8]

geheim = "kersen-42"
print(stempel(geheim, "Betaal Noor 5 euro"))
print(stempel(geheim, "Betaal Noor 50 euro"))
```

**a.** Voorspel of de twee uitvoerregels gelijk zijn. Typ de code daarna over en schrijf de uitvoer op: ........ en ........

**b.** Welke tekst gaat in de hash bij `stempel(geheim, "Betaal Noor 5 euro")`? ........................

**c.** Voeg een regel toe die het stempel voor `"Betaal Daan 5 euro"` print. Wat is er anders dan bij a, en waarom?

**d.** Schrijf een functie `controleer(geheim, bericht, gegeven)` die `True` geeft als het gegeven stempel klopt, en anders `False`. Test hem met `"Betaal Noor 5 euro"` en het stempel dat je bij a vond, en daarna met `"Betaal Noor 500 euro"` en hetzelfde stempel.

**e.** Noor kent het geheim, Eve niet. Maak als Noor met `stempel` een geldig stempel voor `"Betaal Noor 500 euro"`.

**f.** Wat zegt e over wie een stempel kan maken? ................................................

**g.** (vwo) In de praktijk gebruikt men `hmac` in plaats van `hash(geheim + bericht)`. Voeg `import hmac` toe en reken `hmac.new(geheim.encode(), bericht.encode(), "sha256").hexdigest()[:8]` uit voor `"Betaal Noor 5 euro"`. Is dat hetzelfde stempel als bij a?

**h.** (vwo) Zoek op waarom `hmac` beter is. Schrijf één reden en je bron op.

## Opdracht 3: Kijk een handtekening na

Sam heeft het bericht "Betaal Noor 5 euro" ondertekend. In de handtekening zit de hash 48719fa9 (afgesloten met Sams private sleutel). Noor ontvangt vier berichten en maakt van elk zelf de hash.

**a.** Vul in: gelijk of anders, en geldig of ongeldig. Zijn de twee hashes gelijk, dan is de handtekening geldig.

| ontvangen bericht | hash die Noor berekent | hash uit de handtekening | gelijk of anders | geldig of ongeldig |
| --- | --- | --- | --- | --- |
| Betaal Noor 5 euro | 48719fa9 | 48719fa9 | | |
| Betaal Noor 50 euro | 460f1d7c | 48719fa9 | | |
| Betaal Noor 5 euro. | 4300d00f | 48719fa9 | | |
| Betaal noor 5 euro | 7c75dbde | 48719fa9 | | |

**b.** Eve heeft Sams handtekening afgeluisterd. Ze wil hem onder een ander bericht zetten. Leg uit waarom dat niet werkt. Gebruik het woord hash.

...............................................................

**c.** Vul in wie wat kan.

| | Sam | Noor | Eve |
| --- | --- | --- | --- |
| Kan de handtekening maken (heeft de private sleutel van Sam) | | | |
| Kan de handtekening controleren (heeft de publieke sleutel van Sam) | | | |

## Opdracht 4: Volg een keten van certificaten

In het apparaat van Noor staan twee partijen die ze vertrouwt (de root-partijen): Root A en Root B. Dit zijn vier sites.

| site | certificaat ondertekend door | die partij is ondertekend door |
| --- | --- | --- |
| winkel-a.example | Tussenpartij X | Root A |
| winkel-b.example | Tussenpartij Y | Root C |
| bank-inlog.example | zichzelf | |
| school.example | Tussenpartij Z | Root B |

**a.** Bij welke sites krijgt Noor een waarschuwing? Geef bij elke site de reden.

...............................................................

**b.** Waarom ondertekent Root A niet zelf alle sites, maar een paar tussenpartijen?

...............................................................

**c.** (vwo) De private sleutel van Tussenpartij X wordt gestolen. Leg uit wat de dief nu kan doen en waarom dat erger is dan een gestolen sleutel van één site.

...............................................................

**d.** (vwo) Wat moeten de browsers dan doen?

...............................................................

**e.** Het slotje staat in de adresbalk bij `nep-bank.example`. Schrijf op wat je dan wel weet en wat niet.

...............................................................

## Opdracht 5: Log in met uitdaging en antwoord in Python

Je hebt een computer met Python nodig. De server en het apparaat delen hier een geheim (`kersen-42`) om de code kort te houden. Een echte passkey gebruikt een sleutelpaar.

`hmac` maakt van een geheim en een tekst samen één hash.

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

**a.** Voorspel de drie regels uitvoer. Typ de code daarna over en controleer.

**b.** Een meeluisteraar bewaart `oud` en probeert dat antwoord de volgende keer. Waarom werkt dat niet?

**c.** (vwo) Het geheim moet bij de server staan, anders kan die niet controleren. Wat gaat er mis bij een datalek?

**d.** (vwo) Wat doet een sleutelpaar daar beter?

## Opdracht 6: Vergelijk drie manieren van inloggen (extra)

**a.** Vul de tabel in: wat kan er misgaan, en is dat technisch, menselijk of organisatorisch, zoals bij de risicoanalyse?

| manier | lek bij de site | neppe site (phishing) | apparaat kwijt |
| --- | --- | --- | --- |
| wachtwoord | | | |
| wachtwoord en code uit sms | | | |
| passkey | | | |

**b.** Bestaat er een aanval waar ook een passkey niet tegen helpt? Bedenk er een en leg uit waarom.

## Exit-ticket (op een briefje)

1. Eve verandert één teken van een ondertekend bericht. Wat ziet Noor?
2. Wat zit er in een certificaat?
3. Waarom gaat er bij inloggen met een sleutelpaar geen geheim over de lijn?
4. Wat snap je nog niet helemaal?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk naar de drie vragen bovenaan. Welke vraag past?
- **Opdracht 1, hint 2.** Gaat het om de afzender, om de eigenaar van een slot of om inloggen?
- **Opdracht 2, hint 1.** Bij b: wat doet de regel `tekst = geheim + bericht`?
- **Opdracht 2, hint 2.** Bij d: welke twee stempels leg je naast elkaar, en welke van de twee moet je functie nog maken?
- **Opdracht 2, hint 3.** Bij f: wat moet Noor kennen om te kunnen controleren?
- **Opdracht 3, hint 1.** Vergelijk in elke rij de twee hashes teken voor teken.
- **Opdracht 3, hint 2.** Bij b: wat rekent Noor uit als het bericht anders is?
- **Opdracht 3, hint 3.** Bij c: wie heeft welke sleutel van Sam?
- **Opdracht 4, hint 1.** Bij a: volg elke rij naar rechts. Staat de laatste partij in het apparaat van Noor?
- **Opdracht 4, hint 2.** Bij b: wat moet er gebeuren als de sleutel van Root A lekt? En als alleen die van één tussenpartij lekt?
- **Opdracht 4, hint 3.** Bij e: wat controleert een certificaat wel: de naam of de bedoeling?
- **Opdracht 5, hint 1.** Kijk welke uitdaging in `oud` zit.
- **Opdracht 5, hint 2.** Bij b: is de uitdaging de volgende keer dezelfde?
- **Opdracht 5, hint 3.** Bij c: wat vindt een dief in de gegevens van de server?
- **Opdracht 6, hint 1.** Vraag per cel: wat heeft de aanvaller nu, en kan hij daarmee inloggen?
- **Opdracht 6, hint 2.** Bij b: wat gebeurt er nadat je bent ingelogd, of als je alle apparaten kwijt bent?
