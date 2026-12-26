# Werkblad L4.2: Een netwerk beveiligen: TLS, firewall en VPN

Naam: ............................................  Klas: ..............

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

- [ ] TLS met certificaat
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

Bovenaan: ........................................ Weggelaten: ........................................

**d.** Het pakketje van 192.0.2.50 op poort 443 komt binnen, ook al is de afzender een aanvaller. Leg uit waarom de firewall hem niet tegenhoudt.

Alle apparaten in het netwerk 10.0.0.0/24 mogen beheren, niet alleen 10.0.0.5.

**e.** Schrijf regel 2 opnieuw. ........................................

**f.** Welke adressen vallen onder 10.0.0.0/24? ........................................

**g.** Wordt een pakketje van 10.0.1.5 op poort 22 toegelaten? Bij /24: ........ Bij /22: ........

## Opdracht 3: lees wat het slotje belooft

Sam krijgt een sms met een link naar `https://inlog-bank-sam.example`. Hij ziet een slotje.

**a.** Noem twee dingen die Sam nu zeker weet.

**b.** Noem iets wat Sam niet weet.

**c.** Noem één ding dat Sam zelf kan doen om zeker te zijn.

**d.** Een tussenman wil zich op de wifi uitgeven voor `bank-van-sam.example` en stuurt Sam via een vals DNS-antwoord (een DNS-antwoord met het verkeerde adres bij de naam) naar zijn eigen adres. Leg uit waarom het certificaat dan wel helpt.

## Opdracht 4: zoek uit wat een VPN verbergt

**a.** Vul in wie ziet met welke sites Sam praat.

| | Zonder VPN | Met VPN |
| --- | --- | --- |
| De café-wifi | | |
| De provider | | |
| De VPN-aanbieder | | |
| De site zelf (welk adres ziet hij?) | | |

**b.** Noem een situatie waarin een VPN handig is.

**c.** Noem een situatie waarin een VPN niets oplost.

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

## Opdracht 6: leg uit waarom een certificaat helpt (vwo)

Een certificaat zegt: "deze publieke sleutel hoort bij de naam `bank-van-sam.example`", en is ondertekend door een instantie die jouw browser vertrouwt (de browser kent de publieke sleutels van die instanties).

De tussenman maakt zijn eigen publieke en private sleutel (samen een sleutelpaar) en zegt dat het van de bank is.

**a.** Wat controleert de browser?

**b.** Leg uit waarom de tussenman er niet doorheen komt.

Stel dat zo'n instantie een certificaat uitgeeft aan iemand die niet de bank is.

**c.** Wat gaat er dan mis?

**d.** Wat betekent dat voor het vertrouwen in het slotje?

**e.** Leg uit waarom een VPN dat probleem niet oplost.
