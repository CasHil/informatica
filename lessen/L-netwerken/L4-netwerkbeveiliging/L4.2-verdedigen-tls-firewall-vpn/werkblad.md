# Werkblad L4.2: Een netwerk beveiligen: TLS, firewall en VPN

Naam: ............................................  Klas: ..............

**Dit leer je.** Je kiest hoe je een netwerk beschermt, en ontdekt waar elke bescherming ophoudt.

> **Zo kies je een maatregel.** Stel vier vragen. **Welke dreiging?** Welke aanval uit de vorige les, en welke eigenschap raakt die? **Welke maatregel helpt?** **Wat dekt die?** **Wat niet?** Elke maatregel heeft een grens.

> **Zo lees je een poort.** De **poort** is het nummer in een pakketje dat zegt welk programma het krijgt. **Van** is de afzender. Vaste nummers: 443 beveiligd web, 80 gewoon web, 22 beheer op afstand, 25 e-mail versturen, 3389 bureaublad op afstand.

## Opdracht 1: kies samen een maatregel

Vul de tabel in. Rij a doet je docent voor. Rij b en c doe je met je buur.

| | Aanval | Eigenschap | Maatregel | Wat dekt het | Wat niet |
| --- | --- | --- | --- | --- | --- |
| a | Iemand leest op open wifi mee | | | | |
| b | Een tussenman verandert een betaalopdracht | | | | |
| c | Een vreemde probeert de beheerdeur (poort 22) van de server te openen | | | | |

**d.** Doe deze alleen. Een tussenman zit op de wifi. Zet een kruisje bij elke maatregel die tegen hem helpt:

- [ ] het slotje (TLS) met certificaat
- [ ] een VPN naar school
- [ ] een firewall op de server
- [ ] alleen je eigen netwerk gebruiken

## Opdracht 2: lees de regels van de firewall

De firewall van de school heeft deze regels, van boven naar beneden:

| # | doe dit | als Van | en poort |
| --- | --- | --- | --- |
| 1 | toelaten | elk | 443 |
| 2 | toelaten | 10.0.0.5 | 22 |
| 3 | blokkeren | elk | elk |

**a.** Vul in wat de firewall met elk pakketje doet, en welke regel wint.

| Van | poort | wat gebeurt er | regel |
| --- | --- | --- | --- |
| 203.0.113.9 | 443 | | |
| 10.0.0.5 | 22 | | |
| 10.0.0.6 | 22 | | |
| 192.0.2.50 | 443 | | |
| 198.51.100.4 | 25 | | |
| 10.0.0.5 | 3389 | | |

**b.** De school wil dat iedereen e-mail mag versturen via poort 25. Schrijf de nieuwe regel op, en zet erbij waar hij moet staan.

**c.** Wat gebeurt er als de laatste regel (blokkeren, elk, elk) ergens anders staat?

Bovenaan: ........................................

Weggelaten, zonder de regel van b: welke regel past dan nog op een pakketje voor poort 25? ........................................

**d.** Het pakketje van 192.0.2.50 op poort 443 komt binnen, ook al is de afzender een aanvaller. Leg uit waarom de firewall hem niet tegenhoudt.

..............................................................................

Alle apparaten in het netwerk 10.0.0.0/24 mogen beheren, niet alleen 10.0.0.5.

**e.** Schrijf regel 2 opnieuw. ........................................

**f.** Welke adressen vallen onder 10.0.0.0/24? ........................................

**g.** Wordt een pakketje van 10.0.1.5 op poort 22 toegelaten bij /24? ........ (vwo) En bij /22? ........

## Opdracht 3: lees wat het slotje belooft

Sam krijgt een sms met een link naar `https://inlog-bank-sam.example`. Hij ziet een slotje.

**a.** Noem twee dingen die Sam nu zeker weet.

..............................................................................

**b.** Noem iets wat Sam niet weet.

..............................................................................

**c.** Noem één ding dat Sam zelf kan doen om zeker te zijn.

..............................................................................

**d.** Een tussenman op de wifi doet alsof hij `bank-van-sam.example` is. Met een vals DNS-antwoord (het verkeerde adres bij de naam) stuurt hij Sam naar zijn eigen adres. Leg uit waarom het certificaat dan helpt.

..............................................................................

## Opdracht 4: zoek uit wat een VPN verbergt

**a.** Vul in wie ziet met welke sites Sam praat.

| | Zonder VPN | Met VPN |
| --- | --- | --- |
| De café-wifi | | |
| De provider | | |
| De VPN-aanbieder | | |
| De site zelf (welk adres ziet hij?) | | |

**b.** Noem een situatie waarin een VPN handig is.

..............................................................................

**c.** Noem een situatie waarin een VPN niets oplost.

..............................................................................

## Opdracht 5: bouw de firewall in Python (extra)

Hier staan de regels en de functie `past`. Schrijf de functie `beslis(pakket, regels)`: loop langs de regels, geef de actie van de eerste regel die past terug, en geef `"blokkeren"` terug als er geen regel past.

```python
regels = [
    {"actie": "toelaten", "van": "elk", "poort": 443},
    {"actie": "toelaten", "van": "10.0.0.5", "poort": 22},
    {"actie": "blokkeren", "van": "elk", "poort": "elk"},
]

def past(pakket, regel):
    if regel["van"] != "elk" and regel["van"] != pakket["van"]:
        return False
    if regel["poort"] != "elk" and regel["poort"] != pakket["poort"]:
        return False
    return True

def beslis(pakket, regels):
    ...

print(beslis({"van": "203.0.113.9", "poort": 443}, regels))
print(beslis({"van": "10.0.0.6", "poort": 22}, regels))
```

**a.** Voorspel wat de twee `print`-regels moeten afdrukken.

**b.** Draai `past({"van": "10.0.0.6", "poort": 22}, regels[1])`. Wat komt eruit? Welke regel van `past` geeft dat?

**c.** Voeg een regel toe waarmee `10.0.0.6` op poort 22 mag. Draai `past` met die regel en `10.0.0.6`.

**d.** Schrijf `beslis` en controleer je voorspelling bij a.

**e.** Zet de laatste regel bovenaan in `regels` en draai opnieuw. Wat zie je? ........................

**f.** Welk idee uit de les laat dit zien? ........................

**g.** Voeg een regel toe die poort 25 voor iedereen toelaat. Leg uit waar je hem zet.

## Opdracht 6: leg uit waarom een certificaat helpt (vwo, thuis)

Een certificaat zegt: "deze publieke sleutel hoort bij de naam `bank-van-sam.example`", en is ondertekend door een instantie die jouw browser vertrouwt (de browser kent de publieke sleutels van die instanties).

De tussenman maakt zijn eigen publieke en private sleutel (samen een sleutelpaar) en zegt dat het van de bank is.

**a.** Wat controleert de browser?

..............................................................................

**b.** Leg uit waarom de tussenman er niet doorheen komt.

..............................................................................

Stel dat zo'n instantie een certificaat uitgeeft aan iemand die niet de bank is.

**c.** Wat gaat er dan mis?

..............................................................................

**d.** Wat betekent dat voor het vertrouwen in het slotje?

..............................................................................

**e.** Leg uit waarom een VPN dat probleem niet oplost.

..............................................................................

**f.** Bestaat er een manier waarop Sam de bank kan controleren zonder zo'n instantie? Bedenk er een, en noem het nadeel.

..............................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Vraag per rij eerst wat de aanvaller doet: lezen, veranderen of binnendringen?
- **Opdracht 1, hint 2.** Bij d: waar zit de tussenman, en waar staat elke maatregel?
- **Opdracht 2, hint 1.** Begin bij regel 1. Past Van én past de poort? Zo niet, ga naar de volgende regel.
- **Opdracht 2, hint 2.** Bij b: welke regel past op elk pakketje dat nog over is?
- **Opdracht 2, hint 3.** Bij f: bij /24 liggen de eerste 24 bits vast. Hoeveel van de vier getallen zijn dat?
- **Opdracht 3, hint 1.** Een certificaat hoort bij een naam. Lees het adres letter voor letter.
- **Opdracht 4, hint 1.** Teken de route van Sam naar de site. Waar begint en waar eindigt de tunnel?
- **Opdracht 5, hint 1.** Loop met een `for` langs `regels` en gebruik `past`.
- **Opdracht 5, hint 2.** Denk aan wat de functie teruggeeft als de lus klaar is en niets paste.
- **Opdracht 6, hint 1.** Kijk in het kader: wie ondertekent het certificaat, en wat kent de browser al?
