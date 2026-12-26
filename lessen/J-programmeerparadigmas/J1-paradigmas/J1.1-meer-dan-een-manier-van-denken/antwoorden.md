# Antwoorden J1.1: Programmeerparadigma's: verschillende manieren van programmeren

Alle code is uitgevoerd met Python 3.13; de uitkomsten kloppen ook met 3.11.

## Opdracht 1

| | H of W | Waarom |
| --- | --- | --- |
| a (T1) | W | Je zegt dat je het totaal wilt; `sum` bedenkt hoe |
| b (T1) | H | Jij schrijft de lus en laat het vakje `totaal` stap voor stap groeien |
| c (T1) | W | Je vraagt of Sam erin staat; Python bedenkt hoe je zoekt |
| d (T1) | H | Een teller verandert in elke ronde: de toestand verandert in stappen |
| e (T1) | W | Je telt de letters niet zelf |
| f (T2) | W | Je zegt welk gemiddelde je wilt; de spreadsheet bedenkt hoe |

Veelgemaakte fout: a en c als H aanmerken omdat er een `=` staat. De toekenning bewaart alleen het antwoord. De vraag is wie de stappen bedenkt. Hoe en wat is een glijdende schaal: een regel kan beide laten zien.

## Opdracht 2

```python
cijfers = [7, 5, 8, 6, 9]

totaal = 0
for cijfer in cijfers:
    totaal = totaal + cijfer
print(totaal)             # 35
print(sum(cijfers))       # 35

kleinste = cijfers[0]
for cijfer in cijfers:
    if cijfer < kleinste:
        kleinste = cijfer
print(kleinste)           # 5
print(min(cijfers))       # 5

print(sum(cijfers) / len(cijfers))   # 7.0
```

**a.** (T1) 35, beide manieren. **b.** (T1) 5, beide manieren. **c.** (T2) `sum(cijfers) / len(cijfers)` geeft 7.0. **d.** (T2) Wat: je zegt niet hoe er opgeteld en geteld wordt.

Veelgemaakte fouten bij a: de voorspelling 9 (de leerling denkt dat `totaal` bij elk cijfer wordt overschreven). Bij b: `cijfer > kleinste` schrijven (dat geeft het grootste cijfer, 9), of de lus laten staan zoals hij is (dan print hij nog 35).

## Opdracht 3

**a.** (T1) Het recept is hoe (stap voor stap volgen, jij doet het). Pannenkoeken bestellen is wat (de keuken bedenkt hoe).

**b.** (T2) Voorbeelden: een route uitleggen met elke afslag (hoe) tegenover "breng me naar het station" (wat); een kamer opruimen door alles op te noemen tegenover "maak de kamer schoon". Elk voorbeeld is goed als er een hoe-zin en een wat-zin staan.

## Opdracht 4

**a.** (I) Bijvoorbeeld: korter, dus sneller te lezen; minder kans op fouten in de stappen; de taal kan een snellere manier kiezen.

**b.** (I) Je kunt niet ingrijpen in de stappen. Voorbeeld: je wilt bij elke ronde iets tonen of stoppen bij een bepaald getal.

**c.** (I) Omdat jij alleen zegt wat je wilt, mag de taal een slimme manier kiezen. Python sorteert met het algoritme Timsort, een snelle variant van het idee uit B1.6. Jouw programma blijft hetzelfde als dat algoritme later beter wordt.

## Opdracht 5

```python
def zoek_kleinste(cijfers):
    kleinste = cijfers[0]
    for cijfer in cijfers:
        if cijfer < kleinste:
            kleinste = cijfer
    return kleinste

print(zoek_kleinste(cijfers))   # 5
```

**a.** (T2) Niemand op die regel: de functie weet het. Jij zegt wat je wilt (`zoek_kleinste(cijfers)`).

**b.** (I) Een functie verbergt een hoe achter een naam. Wie hem aanroept, zegt wat. Zo is `min` zelf ook gemaakt.

**c.** (I) Voor wie de functie schrijft, is ze hoe. Voor wie haar aanroept, is ze wat. Een programma zonder hoe kan niet: ergens heeft iemand de stappen bedacht, al is het in Python zelf.

## Exit-ticket

1. (R) Een manier van denken over programma's (hoe je een oplossing opschrijft), geen programmeertaal. Python kan meer dan één. Veelgemaakte antwoorden: "een soort programmeertaal" of "een programma dat iets doet".
2. (T1) Wat: je zegt dat je het kleinste wilt, de taal bedenkt hoe. Veelgemaakte fout: "hoe, want er staat `=`" of "hoe, want `min` zoekt stap voor stap". De toekenning bewaart alleen het antwoord, en wie de stappen bedenkt, is Python.
3. (T1) Lus: `teller = 0`, dan `for getal in getallen: teller = teller + 1`, uitkomst `teller`. Zonder lus: `len(getallen)`. Veelgemaakte fouten: `teller` niet op 0 zetten, of `teller = 1` in de lus (dan blijft het 1).
4. Eigen antwoord, geen label. Gebruik deze antwoorden voor de start van J1.2.
