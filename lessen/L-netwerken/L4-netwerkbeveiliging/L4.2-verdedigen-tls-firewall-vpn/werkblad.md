# Werkblad L4.2: Verdedigen: TLS, firewalls en VPN

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij elke maatregel stel je vier vragen. Ze staan ook op het bord.

1. **Dreiging?** Welke aanval uit L4.1, en welke eigenschap raakt het?
2. **Maatregel?** Welke helpt?
3. **Wat dekt het?**
4. **Wat niet?** Elke maatregel heeft een grens.

Je kent de **poort** uit L1.2: het nummer in de kop transport dat zegt welk programma het stuk krijgt. Vaste nummers van de server: 443 beveiligd web, 80 gewoon web, 22 beheer op afstand, 25 e-mail versturen, 3389 bureaublad op afstand.

## Opdracht 1: samen kiezen

| | Aanval | Eigenschap | Maatregel | Wat dekt het | Wat niet |
| --- | --- | --- | --- | --- | --- |
| a | Iemand leest op open wifi mee (**ik doe**) | | | | |
| b | Een tussenman verandert een betaalopdracht (**wij doen**) | | | | |
| c | Een vreemde probeert de beheerdeur (poort 22) van de server te openen (**wij doen**) | | | | |

**d.** (**jij doet**) Een tussenman zit op de wifi. Zet een kruisje bij elke maatregel die tegen hem helpt:

- [ ] TLS met certificaat
- [ ] een VPN naar school
- [ ] een firewall op de server
- [ ] alleen je eigen netwerk gebruiken

## Opdracht 2: de firewall

De firewall van de school heeft deze regels, van boven naar beneden:

| # | doe dit | als Van | en poort |
| --- | --- | --- | --- |
| 1 | toelaten | elk | 443 |
| 2 | toelaten | 10.0.0.5 | 22 |
| 3 | blokkeren | elk | elk |

**a.** Wat doet de firewall met deze pakketjes? Noteer ook welke regel wint.

| Van | poort | wat gebeurt er | regel |
| --- | --- | --- | --- |
| 203.0.113.9 | 443 | | |
| 10.0.0.5 | 22 | | |
| 10.0.0.6 | 22 | | |
| 192.0.2.50 | 443 | | |
| 198.51.100.4 | 25 | | |
| 10.0.0.5 | 3389 | | |

**b.** De school wil dat iedereen e-mail mag versturen via poort 25. Schrijf de nieuwe regel op en zeg waar hij moet staan.

**c.** Wat gebeurt er als de laatste regel (blokkeren, elk, elk) bovenaan staat? En als hij ontbreekt?

**d.** Het pakketje van 192.0.2.50 op poort 443 komt binnen, ook al is de afzender een aanvaller. Waarom houdt de firewall hem niet tegen?

**e.** (huiswerk) Alle apparaten in het netwerk 10.0.0.0/24 mogen beheren, niet alleen 10.0.0.5. Schrijf regel 2 opnieuw. Welke adressen vallen onder 10.0.0.0/24? Wordt een pakketje van 10.0.1.5 op poort 22 toegelaten? En als er 10.0.0.0/22 stond?

## Opdracht 3: het slotje

Sam krijgt een sms met een link naar `https://inlog-bank-sam.example`. Hij ziet een slotje.

**a.** Wat weet Sam nu zeker? Noem twee dingen.

**b.** Wat weet Sam niet?

**c.** Wat kan Sam zelf doen om zeker te zijn? Noem er één.

**d.** Een tussenman wil zich op de wifi uitgeven voor `bank-van-sam.example` en stuurt Sam via een vals DNS-antwoord (L2.2) naar zijn eigen adres. Waarom helpt het certificaat dan wel?

## Opdracht 4: de VPN

**a.** Vul in wie ziet met welke sites Sam praat.

| | Zonder VPN | Met VPN |
| --- | --- | --- |
| De café-wifi | | |
| De provider | | |
| De VPN-aanbieder | | |
| De site zelf (welk adres ziet hij?) | | |

**b.** Noem een situatie waarin een VPN handig is, en een waarin hij niets oplost.

## Opdracht 5: de firewall in Python (extra)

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

**a.** (traceren en schrijven) Wat moeten deze twee regels afdrukken? Schrijf `beslis` en controleer.

**b.** (uitleggen) Zet de laatste regel bovenaan in `regels` en draai opnieuw. Wat zie je, en welk les-idee is dat?

**c.** (schrijven) Voeg een regel toe die poort 25 voor iedereen toelaat. Waar zet je hem, en waarom?

## Opdracht 6: waarom helpt een certificaat? (vwo)

Een certificaat zegt: "deze publieke sleutel hoort bij de naam `bank-van-sam.example`", en is ondertekend door een instantie die jouw browser vertrouwt (de browser kent de publieke sleutels van die instanties).

**a.** De tussenman maakt zijn eigen sleutelpaar en zegt dat het van de bank is. Wat controleert de browser, en waarom komt de tussenman er niet doorheen?

**b.** Wat gaat er mis als zo'n instantie een certificaat uitgeeft aan iemand die niet de bank is? Wat betekent dat voor het vertrouwen in het slotje?

**c.** Hoe lost een VPN dat probleem niet op?
