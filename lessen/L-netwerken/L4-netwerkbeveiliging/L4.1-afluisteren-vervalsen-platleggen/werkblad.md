# Werkblad L4.1: Aanvallen op een netwerk: afluisteren, vervalsen, platleggen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt uit wat iemand met jouw berichten kan doen terwijl ze onderweg zijn.

Je probeert niets uit op een echt systeem: dat is strafbaar.

> **Zo bekijk je een aanval.** Stel vier vragen. **Waar zit de aanvaller?** Op welke plek van de route? **Wat doet hij?** Lezen, veranderen, vervalsen of tegenhouden? **Welke eigenschap raakt het?** Vertrouwelijkheid, integriteit of beschikbaarheid? **Passief of actief?** Raakt hij het pakketje aan?
>
> **Vertrouwelijkheid**: alleen wie het mag, kan het lezen. **Integriteit**: het klopt en is niet veranderd. **Beschikbaarheid**: je kunt erbij.

## Opdracht 1: deel samen aanvallen in

Vul de tabel in. Rij a doet je docent voor. Rij b doe je met je buur, rij c en d alleen.

| | Geval | Waar | Wat doet hij | Eigenschap | Passief of actief |
| --- | --- | --- | --- | --- | --- |
| a | In de trein leest iemand mee wat anderen op open wifi versturen | | | | |
| b | Een betaalopdracht wordt onderweg veranderd: het rekeningnummer is anders | | | | |
| c | Een mail met "Van: directeur" vraagt een medewerker geld over te maken, maar komt van een vreemde | | | | |
| d | Een nep-wifi heeft de naam van een café. Alles wat je verstuurt, loopt via de aanvaller | | | | |

## Opdracht 2: zoek de aanvallers op de route

Sam bestelt iets bij een webwinkel. Het pakketje gaat van Sams telefoon naar de wifi-router thuis, dan naar de provider (het bedrijf waar je internet van hebt), dan langs twee routers, dan naar de server van de winkel.

**a.** Vul de tabel in. Noem per plek een aanvaller die daar kan zitten en wat die kan doen. Het gaat om de plek, niet om de naam van de aanvaller.

| Plek | Wie kan daar zitten? | Wat kan hij doen? |
| --- | --- | --- |
| Wifi-router thuis | | |
| Provider | | |
| Tussenrouters | | |
| Server van de winkel | | |

**b.** Over welke plek heb je zelf de meeste controle? ........................

**c.** Over welke plek heb je de minste controle? ........................

## Opdracht 3: bereken hoeveel klanten er nog door komen

Een server kan 200 verzoeken per seconde aan. Op een gewone dag komen er 50 verzoeken per seconde van echte klanten. Komt er meer binnen dan de server aankan, dan valt een deel weg. Dat treft echte klanten en nepverzoeken door elkaar.

**a.** Aanval 1: één afzender stuurt er 5000 per seconde bij. Van de echte klanten komt hetzelfde deel erdoor als van alle verzoeken. Voorbeeld: komt er 400 per seconde binnen, dan wordt 200 van de 400 bediend, dus 50%.

In totaal per seconde: ........ Bediend, in hele procenten: ........

**b.** Aanval 2: 1000 afzenders sturen er elk 10 per seconde bij.

In totaal per seconde: ........ Bediend, in hele procenten: ........

**c.** De beheerder blokkeert bij aanval 1 het ene adres. Welk deel van de echte klanten komt nu door? ........

**d.** Noem twee redenen waarom blokkeren niet goed helpt bij aanval 2.

1. ........................................................................

2. ........................................................................

**e.** (vwo) De beheerder zet er servers bij die elk 200 verzoeken per seconde aankunnen. Bereken hoeveel servers hij in totaal nodig heeft.

Aanval 1: ........ Aanval 2: ........

**f.** (vwo) Leg uit wat dat betekent voor een beheerder die voor elke server moet betalen.

..............................................................................

## Opdracht 4: zoek uit wat een valse peer kan doen (vwo)

In de les over peer-to-peer stond elke foto op twee computers. Een peer geeft een veranderde kopie van foto A door aan een andere peer.

**a.** Welke eigenschap is geraakt? ........ Passief of actief? ........

**b.** Leg uit hoe de ontvanger kan merken dat de kopie niet klopt. Gebruik wat je over een hash leerde (de vingerafdruk van gegevens).

..............................................................................

**c.** Wat zegt dit over de bewering "peer-to-peer heeft geen zwakke schakel"? Deed je de les over het eens worden zonder baas, denk dan aan de knopen die daar niet mochten liegen.

..............................................................................

## Opdracht 5: reken het aandeel uit met Python (extra)

```python
def aandeel(capaciteit, echt, nep):
    totaal = echt + nep
    if totaal <= capaciteit:
        return 1.0
    return capaciteit / totaal

print(round(aandeel(200, 50, 0), 2))
print(round(aandeel(200, 50, 5000), 2))
print(round(aandeel(200, 50, 10000), 2))
```

**a.** Voorspel wat deze drie regels afdrukken.

**b.** Typ de code over en controleer je voorspelling.

**c.** Verander in de drie `print`-regels de capaciteit `200` in `400`. Wat verandert er aan de drie uitkomsten?

**d.** Zoek uit tot hoeveel nepverzoeken per seconde de echte klanten niets merken. Gebruik een lus die `nep` in stappen van 10 laat oplopen, of redeneer het uit. ........

**e.** Noem één ding dat deze functie niet laat zien over een echte aanval.

..............................................................................

**f.** Bestaat er een aantal servers waarmee niemand je ooit plat krijgt? Leg uit.

..............................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zoek in elk geval eerst het werkwoord: wat gebeurt er met het bericht?
- **Opdracht 1, hint 2.** Vraag daarna: ziet iemand iets wat hij niet mag zien, klopt iets niet meer, of komt iets niet aan?
- **Opdracht 2, hint 1.** Denk bij elke plek aan wie die plek beheert.
- **Opdracht 2, hint 2.** Kies voor wat hij kan doen uit de vier woorden in het kader bovenaan.
- **Opdracht 3, hint 1.** Tel eerst alle verzoeken per seconde bij elkaar, ook die van de echte klanten.
- **Opdracht 3, hint 2.** Deel wat de server aankan door dat totaal en maak er procenten van.
- **Opdracht 3, hint 3.** Bij d: hoe ziet één van die 1000 afzenders eruit vergeleken met een gewone klant?
- **Opdracht 4, hint 1.** Wat is er met de foto gebeurd? Kijk in het kader welke eigenschap daarbij hoort.
- **Opdracht 5, hint 1.** Bij d: wanneer is `totaal` nog niet groter dan `capaciteit`?
- **Opdracht 5, hint 2.** Bij f: kies een aantal servers. Wat kan de aanvaller dan doen?
