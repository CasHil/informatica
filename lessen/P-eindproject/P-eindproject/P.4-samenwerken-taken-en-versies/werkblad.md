# Werkblad P.4: Eindproject 4: taken, planning en versiebeheer

Naam: ............................................  Groep: ..............

**Dit leer je.** Je bewaart elke versie van je code en verdeelt het werk met je groep.

Deel A doe je alleen, op je eigen computer. Deel B, C en D doe je met je groep.

## Deel A: oefen met versiebeheer (alleen)

Je oefent met een klein programma dat niets met jullie product te maken heeft. Zo kun je niets stukmaken.

Versiebeheer is een programma dat elke versie van je werk bewaart, met een bijschrift. Je docent zegt welk programma je gebruikt. Vul de kolom met knoppen in terwijl je docent het laat zien.

| Handeling | Met knoppen | In de terminal |
| --- | --- | --- |
| Versiebeheer starten in een map | ........................ | `git init` |
| Vastleggen (commit) | ........................ | `git add .` en dan `git commit -m "boodschap"` |
| Geschiedenis bekijken | ........................ | `git log --oneline` |
| Een commit terugdraaien | ........................ | `git revert --no-edit <id>` (de id staat in `git log --oneline`) |

**Stap 1.** Maak een map `oefen` met daarin het bestand `punten.py` (je docent geeft je `punten_1.py`, of typ het over). Start versiebeheer in die map.

```python
def totaal(punten):
    som = 0
    for p in punten:
        som = som + p
    return som

print(totaal([3, 5, 2]))
```

**Stap 2.** Wat verwacht je dat het programma print? ........

Voer het uit en controleer. Leg daarna vast met de boodschap `Totaal van een lijst punten werkt`.

**Stap 3.** Vervang de inhoud van `punten.py` door deze code (of gebruik `punten_2.py` van je docent) en voer het uit:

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

Leg vast met een boodschap die zegt wat er nu werkt. Schrijf je boodschap hier op:

.......................................................................................

**Stap 4.** Verander regel 4 (`som = som + p`) in `som = som + p + 1`: een bonuspunt per cijfer. Leg vast met de boodschap `Bonuspunt per cijfer`. Voer het daarna uit.

Wat print het programma nu? ........ Wat had het moeten zijn? ........

*Hier stopt het eerste stuk. Wacht op de uitleg van je docent.*

**Stap 5.** Open de geschiedenis en klik de laatste commit aan (in de terminal: `git show HEAD`, de laatste commit; sluit af met `q`).

**a.** Welke regel veranderde? ....................................................................

**b.** Draai deze commit terug en voer het programma uit. Wat print het nu? ........................................

**Stap 6.** Neem de geschiedenis over zoals je hem nu ziet, de nieuwste bovenaan.

| boodschap | werkt het programma bij deze versie? |
| --- | --- |
| | |
| | |
| | |
| | |

**c.** Hoeveel versies staan er in de geschiedenis? ........

**d.** Staat de commit `Bonuspunt per cijfer` er nog in? ........

**e.** Leg in één zin uit waarom terugdraaien met een nieuwe commit veiliger is dan een oude map terugzetten.

...............................................................................................

> Je kunt ook een oudere commit terugdraaien. Alleen die ene wijziging gaat weg; wat je daarna vastlegde, blijft staan. Voer daarna het programma uit.

**Afteken-punt 1.** Een groepsgenoot controleert op je scherm: de geschiedenis heeft vier regels (drie commits met een goede boodschap en één terugdraaiing), en `punten.py` print 10 en 3.3333333333333335.

Afgetekend door: ............................................

### Extra: bekijk een oude versie (vwo)

Bekijk hoe `punten.py` er in je eerste commit uitzag, zonder iets terug te draaien. In de terminal: `git show <id>:punten.py`, met de id van je eerste commit.

Hoeveel regels had het bestand toen? ........

## Deel B: verdeel de rollen en maak afspraken (groep)

Met een rol let je ergens op. Iedereen bouwt mee, ook de planner. Schrijf bij elke rol een naam.

| Rol | Waar die persoon op let | Naam |
| --- | --- | --- |
| Planner | Het takenbord klopt en staat aan het begin van elke les op de goede plek | |
| Testleider | Elke moet-eis heeft een test, en de tests worden uitgevoerd voor je iets deelt | |
| Contact met de gebruiker | Vragen aan de gebruiker gaan via deze persoon, en de antwoorden komen op een lijst | |
| Bewaker van de versies | De commits hebben goede boodschappen en de geschiedenis is netjes | |

Met z'n drieën neemt één persoon twee rollen.

Maak de vier afspraken af. Schrijf ze zo dat een ander kan zien of jullie ze hebben gehouden.

1. Een taak is klaar als ..................................................................................

2. Als iemand een taak niet af heeft, zegt hij het ........................................ en dan ....................

3. Als we het oneens zijn, dan ......................................................................................

4. Voordat iemand iets deelt, kijkt ........................ ernaar. Een opmerking noemt de regel, wat je zag en een voorstel. Ze gaat over de code, niet over de maker.

## Deel C: maak het takenbord (groep)

Kies eerst: de moet-eis die je gebruiker het meest wil, is ronde 1. De andere moet-eisen zijn ronde 2.

Leg de eisenlijst uit P.2 en de functiekaarten uit P.3 op tafel. Zet elke moet-eis van ronde 1 en 2 op het bord. Is een eis te groot voor één persoon in één les? Knip hem dan in taken. "Klaar als" is wat een ander kan zien of testen als de taak af is. Een ronde is een les waarin je bouwt: ronde 1 is P.5, ronde 2 is P.6.

| Taak | Eis | Eigenaar (één naam) | Klaar als | Ronde | Status |
| --- | --- | --- | --- | --- | --- |
| | | | | 1 | te doen |
| | | | | 1 | te doen |
| | | | | 1 | te doen |
| | | | | 1 | te doen |
| | | | | 2 | te doen |
| | | | | 2 | te doen |

Controleer je bord met vier vragen:

- Heeft elke taak precies één eigenaar, geen "iedereen"?
- Kan iemand anders zien of de taak klaar is, zonder dat de eigenaar erbij is?
- Past elke taak in één les werk voor één persoon?
- Heeft elk groepslid een eigen onderdeel van het product (bijvoorbeeld scherm, logica, gegevens of test)? Schrijf het erbij: ........................................

**Afteken-punt 2.** Je docent kijkt naar het bord van de groep en stelt één vraag.

Afgetekend door docent: ............................................

## Deel D: maak de planning (groep)

Vul in welke eisen jullie in elke les bouwen. P.7, P.10 en P.11 liggen vast.

| Les | Ronde | Wat er klaar moet zijn | Eisen |
| --- | --- | --- | --- |
| P.5 | 1 | De kern: jullie eerste moet-eis werkt | |
| P.6 | 2 | De rest van de moet-eisen, met tests | |
| P.7 | | Demo en feedback | |
| P.8 | 3 | Feedback verwerkt, de zou-moeten-eisen | |
| P.9 | 4 | Afmaken en opruimen, de kan-eisen alleen als er tijd is | |
| P.10 | | Testen met echte gebruikers | |
| P.11 | | Presenteren en opleveren | |

Zet daarna de taken van ronde 3 en 4 op het bord, elk met één eigenaar en een klaar-als. Heeft elk groepslid in totaal minstens twee eigen functies?

## Deel E: welke taak moet eerst klaar zijn? (vwo)

Teken op je bord een pijl van taak A naar taak B als B pas kan beginnen als A klaar is.

**a.** Van welke taak gaan de meeste pijlen uit? ........................................

**b.** Wat gebeurt er met de planning als die taak een les uitloopt? ........................................

**c.** Hoe maak je dat risico kleiner? Denk aan een voorlopige versie van een functie.

...............................................................................................

## Logboek (ieder voor zich)

Wat heb ik vandaag gedaan? ............................................................................

Wat deden de anderen in mijn groep? ............................................................................

Hulp of bronnen die ik heb gebruikt: ............................................................................

## Huiswerk

- Maak deel A af als dat in de les niet lukte.
- Maak met je groep de planning en het bord voor ronde 3 en 4 af (ongeveer 10 minuten).
- Vwo: de extra opdracht bij deel A en deel E (ongeveer 10 minuten).
- Vul je logboek in.

Geen computer thuis? Doe het bord en de planning op papier. Maak deel A af op school.

Leg het bord en de planning aan het begin van P.5 op tafel.

## Extra: kan terugdraaien iets kapotmaken? (extra)

Bestaat er een geval waarin je een goede commit terugdraait en het programma daarna niet meer werkt? Beschrijf twee commits waarbij dat gebeurt.

Commit 1: ............................................  Commit 2: ............................................

Welke draai je terug, en wat gaat er dan mis? ............................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Deel A, hint 1.** Print het programma niet wat je verwacht? Kijk eerst of je het bestand hebt opgeslagen.
- **Deel A, hint 2.** Zie je geen commit? Controleer of je versiebeheer in de map `oefen` hebt gestart.
- **Deel A, hint 3.** Bij stap 5: open de geschiedenis en klik op `Bonuspunt per cijfer`. Vergelijk elke regel met de versie ervoor.
- **Deel B, hint 1.** Hoe zie je over een week of jullie de afspraak hielden?
- **Deel B, hint 2.** Begin zin 1 met iets wat je kunt aanwijzen, zoals een test of een commit.
- **Deel C, hint 1.** Kan één persoon deze eis in één les af krijgen?
- **Deel C, hint 2.** Neem de eerste moet-eis. Kijk welke functiekaarten erbij horen: elke kaart is een taak.
- **Deel D, hint 1.** Wat moet de gebruiker bij de demo al kunnen proberen?
- **Deel D, hint 2.** Zet eerst alle moet-eisen vóór P.7. Verdeel ze over P.5 en P.6.
- **Deel E, hint 1.** Welke functie roept een andere functie aan?
- **Deel E, hint 2.** Kies één taak. Vraag: kan de eigenaar beginnen als de rest nog niets heeft?
- **Extra, hint 1.** Wanneer kan de ene wijziging niet zonder de andere?
- **Extra, hint 2.** Stel: commit 1 maakt een functie. Bedenk nu wat commit 2 doet.
