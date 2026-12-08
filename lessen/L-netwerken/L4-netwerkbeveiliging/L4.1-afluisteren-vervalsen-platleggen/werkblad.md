# Werkblad L4.1: Afluisteren, vervalsen en platleggen

Naam: ............................................  Klas: ..............

Dit werkblad gaat over wat een aanvaller kan, zodat je kunt kiezen wat ertegen helpt. Je probeert niets uit op een echt systeem: dat is strafbaar.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij elke aanval stel je vier vragen. Ze staan ook op het bord.

1. **Waar zit de aanvaller?** Op welke plek van de route?
2. **Wat doet hij?** Lezen, veranderen, vervalsen of tegenhouden?
3. **Welke eigenschap?** Vertrouwelijkheid, integriteit of beschikbaarheid?
4. **Passief of actief?** Raakt hij het pakketje aan?

## Opdracht 1: samen analyseren

| | Geval | Waar | Wat doet hij | Eigenschap | Passief of actief |
| --- | --- | --- | --- | --- | --- |
| a | In de trein leest iemand mee wat anderen op open wifi versturen (**ik doe**) | | | | |
| b | Een betaalopdracht wordt onderweg veranderd: het rekeningnummer is anders (**wij doen**) | | | | |
| c | Een mail met "Van: directeur" vraagt een medewerker geld over te maken, maar komt van een vreemde (**jij doet**) | | | | |
| d | Een nep-wifi heeft de naam van een café. Alles wat je verstuurt, loopt via de aanvaller (**jij doet**) | | | | |

## Opdracht 2: de route

Sam bestelt iets bij een webwinkel. Het pakketje gaat van Sams telefoon naar de wifi-router thuis, dan naar de provider, dan langs twee routers, dan naar de server van de winkel.

Vul de tabel in. Noem per plek een aanvaller die daar kan zitten (er is geen goed of fout in de naam, het gaat om de plek) en wat die kan doen.

| Plek | Wie kan daar zitten? | Wat kan hij doen? |
| --- | --- | --- |
| Wifi-router thuis | | |
| Provider | | |
| Tussenrouters | | |
| Server van de winkel | | |

Welke plek kun je zelf het beste in de hand houden? En welke het slechtst?

## Opdracht 3: platleggen

Een server kan 200 verzoeken per seconde aan. Op een gewone dag komen er 50 verzoeken per seconde van echte klanten. Als er meer binnenkomt dan de server aankan, valt een deel weg, door elkaar: echte klanten en nepverzoeken.

**a.** Aanval 1: één afzender stuurt er 5000 per seconde bij. Hoeveel verzoeken per seconde komen er in totaal binnen? Welk deel (in procenten, afgerond op hele procenten) van de verzoeken wordt bediend? Dat deel geldt ook voor de echte klanten.

**b.** Aanval 2: 1000 afzenders sturen er elk 10 per seconde bij. Hoeveel is dat in totaal bij elkaar? Welk deel wordt nu bediend?

**c.** De beheerder blokkeert bij aanval 1 het ene adres. Welk deel van de echte klanten komt nu door?

**d.** Waarom helpt blokkeren niet goed bij aanval 2? Noem twee redenen.

**e.** (vwo) De beheerder zet er servers bij van elk 200 verzoeken per seconde. Hoeveel servers heeft hij nodig om aanval 1 aan te kunnen, en hoeveel voor aanval 2? Wat betekent dat voor een beheerder die moet betalen voor elke server?

## Opdracht 4: peer-to-peer (vwo)

In L3.1 stond elke foto op twee computers. Een peer geeft een veranderde kopie van foto A door aan een andere peer.

**a.** Welke eigenschap is geraakt? Passief of actief?

**b.** Hoe zou de ontvanger kunnen merken dat de kopie niet klopt? Gebruik wat je in E2.3 over een hash leerde.

**c.** Wat zegt dit over de claim "peer-to-peer heeft geen zwakke schakel"? (Wie L3.2 deed: daar mochten knopen niet liegen. Wat verandert er als een knoop dat wel doet?)

## Opdracht 5: Python, welk aandeel komt erdoor? (extra)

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

**a.** (traceren) Voorspel wat deze drie regels afdrukken. Typ de code daarna over en controleer.

**b.** (schrijven) Tot hoeveel nepverzoeken per seconde merken de echte klanten niets? Zoek het met een lus die nep laat oplopen in stappen van 10, of redeneer het uit.

**c.** (uitleggen) Wat laat deze functie niet zien over een echte aanval? Noem één ding.
