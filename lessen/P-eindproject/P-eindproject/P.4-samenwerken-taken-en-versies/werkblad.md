# Werkblad P.4: Samenwerken, taken en versies

Naam: ............................................  Groep: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Dit werkblad heeft vijf delen. Deel A doe je alleen op je eigen computer, in twee stukken: stap 1 tot en met 4 en daarna stap 5 en 6. Deel B, C en D doe je met je groep. Wat van D niet af is en deel E (vwo) is huiswerk, samen met een logboekregel.

## Deel A: versiebeheer oefenen (alleen, 8 minuten voor stap 1 tot en met 4, 5 minuten voor stap 5 en 6)

Je oefent op een klein programma dat niets met jullie product te maken heeft. Zo kun je niets stukmaken.

Welk gereedschap gebruik je? Je docent zegt het. De handelingen zijn overal hetzelfde:

| Handeling | Met knoppen | In de terminal |
| --- | --- | --- |
| Versiebeheer starten in een map | ........................ | `git init` |
| Vastleggen (commit) | ........................ | `git add .` en dan `git commit -m "boodschap"` |
| Geschiedenis bekijken | ........................ | `git log --oneline` |
| Een commit terugdraaien | ........................ | `git revert --no-edit <id>` (de id staat in `git log --oneline`) |

De linkerkolom vult je docent met je in, voor het gereedschap van de klas.

**Stap 1.** Maak een map `oefen` en zet daarin het bestand `punten.py` (kopieer `punten_1.py` van je docent, of typ het over). Start versiebeheer in die map.

```python
def totaal(punten):
    som = 0
    for p in punten:
        som = som + p
    return som

print(totaal([3, 5, 2]))
```

**Stap 2.** Voer uit. Wat verwacht je? ........ Klopt het? Leg vast met de boodschap: `Totaal van een lijst punten werkt`.

**Stap 3.** (`punten_2.py` van je docent is dit bestand.) Vervang de inhoud van `punten.py` door dit en voer uit:

```python
def totaal(punten):
    som = 0
    for p in punten:
        som = som + p
    return som


def gemiddelde(punten):
    return totaal(punten) / len(punten)


print(totaal([3, 5, 2]))
print(gemiddelde([3, 5, 2]))
```

Leg vast. Bedenk zelf een boodschap die zegt wat er nu werkt. Schrijf hem hier op:

.......................................................................................

**Stap 4.** Verander regel 4 (`som = som + p`) in `som = som + p + 1` (een bonuspunt per cijfer). Voer uit. Wat zie je? ........ Wat had het moeten zijn? ........ Leg vast met de boodschap `Bonuspunt per cijfer`, ook al klopt het niet. Dat doen we met opzet.

*Hier stopt het eerste stuk. Wacht op de uitleg van je docent.*

**Stap 5.** Open de geschiedenis. Klik de laatste commit aan en kijk wat er veranderde (in de terminal: `git show HEAD`, sluit af met `q`).

a. Welke regel veranderde? ....................................................................

b. Draai deze commit terug. Voer uit. Wat zie je nu? ........................................

**Stap 6.** Vul de geschiedenis in zoals je hem nu ziet (nieuwste bovenaan).

| boodschap | werkt het programma bij deze versie? |
| --- | --- |
| | |
| | |
| | |
| | |

**Vragen.**

c. Hoeveel versies staan er in de geschiedenis? ........

d. Staat de commit `Bonuspunt per cijfer` er nog in? Ja of nee. ........

e. (Huiswerk als de tijd op is.) Waarom is terugdraaien met een nieuwe commit veiliger dan een oude map terugzetten? Schrijf één zin.

...............................................................................................

**Afteken-punt 1.** Een groepsgenoot kijkt naar je scherm: vier regels in de geschiedenis: drie commits met een goede boodschap en één terugdraaiing, en `punten.py` geeft 10 en 3.3333333333333335.

Afgetekend door: ............................................

### A7 (vwo, 3 minuten, als je eerder klaar bent, anders huiswerk): een oude versie bekijken

Je wilt zien hoe `punten.py` er in je eerste commit uitzag, zonder iets terug te draaien. Zoek in je gereedschap hoe je een oude versie van één bestand bekijkt (in de terminal: `git show <id>:punten.py`, met de id van je eerste commit). Hoeveel regels had het bestand toen? ........

## Deel B: rollen en afspraken (groep, 5 minuten)

Een rol is iets wat je bewaakt. Iedereen bouwt, ook de planner.

| Rol | Wat die persoon bewaakt | Naam |
| --- | --- | --- |
| Planner | Het takenbord klopt en staat aan het begin van elke les op de goede plek | |
| Testleider | Elke moet-eis heeft een test, en de tests worden uitgevoerd voor je iets deelt | |
| Contact met de gebruiker | Vragen aan de gebruiker gaan via deze persoon, en de antwoorden komen op een lijst | |
| Bewaker van de versies | De commits hebben goede boodschappen en de geschiedenis is netjes | |

Met drie personen neemt één persoon twee rollen. Het is geen baas-rol: de planner bouwt ook.

Maak vier werkafspraken af. Schrijf ze zo dat een ander kan zien of jullie ze hebben gehouden.

1. Een taak is klaar als ..................................................................................

2. Als iemand een taak niet af heeft zegt hij het ........................................ en dan ....................

3. Als we het oneens zijn, dan ......................................................................................

4. Elkaars werk bekijken: voordat iemand iets deelt, kijkt ........................ ernaar. Een opmerking zegt waar (de regel), wat je merkte, en een voorstel, en gaat over de code, niet over de maker (zoals in D2.6).

## Deel C: het takenbord (groep, 7 minuten)

Neem de eisenlijst uit P.2 en de functiekaarten uit P.3. Zet elke moet-eis van ronde 1 en 2 op het bord. Knip een eis in taken als hij te groot is voor één persoon in één les.

| Taak | Eis | Eigenaar (één naam) | Klaar als | Ronde | Status |
| --- | --- | --- | --- | --- | --- |
| | | | | 1 | te doen |
| | | | | 1 | te doen |
| | | | | 1 | te doen |
| | | | | 1 | te doen |
| | | | | 2 | te doen |
| | | | | 2 | te doen |

Controleer je eigen bord met drie vragen:

- Heeft elke taak precies één eigenaar, geen "iedereen"?
- Kan iemand anders zien of de taak klaar is, zonder dat de eigenaar erbij is?
- Past elke taak in één les werk voor één persoon?
- Heeft elk groepslid een eigen onderdeel van het product (bijvoorbeeld scherm, logica, gegevens of test)? Schrijf het erbij: ........................................

**Afteken-punt 2.** Je docent kijkt naar het bord van de groep en stelt één vraag.

Afgetekend door docent: ............................................

## Deel D: planning (groep, 5 minuten in de les, de rest huiswerk, samen ongeveer 12 minuten)

Vul voor jullie product in wat er in elke les gebeurt. P.7 en P.10 zijn vast; de rest hangt van jullie eisen af.

| Les | Ronde | Wat er klaar moet zijn | Eisen |
| --- | --- | --- | --- |
| P.5 | 1 | De kern: de dunste lijn door het product werkt | |
| P.6 | 2 | De rest van de moet-eisen, met tests | |
| P.7 | | Demo en feedback | |
| P.8 | 3 | Feedback verwerkt, de zou-moeten-eisen | |
| P.9 | 4 | Afmaken en opruimen, de kan-eisen alleen als er tijd is | |
| P.10 | | Testen met echte gebruikers | |
| P.11 | | Presenteren en opleveren | |

Vul daarna (huiswerk) het bord aan met de taken van ronde 3 en 4. Zet bij elke taak één eigenaar en een klaar-als. Controleer: heeft elk groepslid in totaal minstens twee eigen functies?

## Deel E (vwo, huiswerk): afhankelijkheden (5 minuten)

Teken op je bord een pijl van taak A naar taak B als B niet kan beginnen voor A klaar is.

a. Welke taak heeft de meeste pijlen naar zich toe? ........................................

b. Wat gebeurt er met de planning als die taak een les uitloopt? ........................................

c. Wat kun je doen om dat risico kleiner te maken? (Denk aan voorlopige versies uit D1.19.)

...............................................................................................

## Logboek (huiswerk, 2 minuten)

Schrijf in je logboek (zoals in P.1) drie zinnen over deze les: wat deed ik, wat deden de anderen, welke hulp of bron heb ik gebruikt.
