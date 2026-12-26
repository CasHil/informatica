# Antwoorden L4.2: Een netwerk beveiligen: TLS, firewall en VPN

## Opdracht 1

| | Eigenschap | Maatregel | Wat dekt het | Wat niet |
| --- | --- | --- | --- | --- |
| a (T1) | Vertrouwelijkheid | TLS (slotje), eventueel VPN | De inhoud is versleuteld | De site zelf, malware op je eigen laptop; je ziet nog welke sites je bezoekt (zonder VPN) |
| b (T1) | Integriteit | TLS met certificaat | Een veranderd pakketje wordt gemerkt; de tussenman kan zich niet voor de bank uitgeven | Een nepsite met een eigen slotje; je moet de naam zelf nakijken |
| c (T2) | Beschikbaarheid en vertrouwelijkheid (een vreemde in de server) | Firewall: poort 22 alleen toelaten voor het adres van de beheerder | Vreemde adressen komen er niet in | Een beheerder met een gelekt wachtwoord (E2.3: tweede stap); een aanvaller die het adres van de beheerder gebruikt |

**d.** (T2) Helpen: TLS met certificaat, een VPN naar school, alleen je eigen netwerk gebruiken. Helpt niet: een firewall op de server. De tussenman zit onderweg, de firewall staat bij de server en ziet alleen wat daar aankomt. Controle 5 (slide 14) is deze vraag: antwoord C.

## Opdracht 2

**a.** (T1)

| Van | poort | wat gebeurt er | regel |
| --- | --- | --- | --- |
| 203.0.113.9 | 443 | toelaten | 1 |
| 10.0.0.5 | 22 | toelaten | 2 |
| 10.0.0.6 | 22 | blokkeren | 3 |
| 192.0.2.50 | 443 | toelaten | 1 |
| 198.51.100.4 | 25 | blokkeren | 3 |
| 10.0.0.5 | 3389 | blokkeren | 3 |

Veelgemaakte fout: 10.0.0.6 (een collega van de beheerder) laten toelaten omdat "het ook een intern adres is". De regel zegt alleen 10.0.0.5.

**b.** (T1) "toelaten, Van elk, poort 25", op een plek boven regel 3 (bijvoorbeeld als nieuwe regel 3). Staat hij onder "blokkeren, elk, elk", dan komt hij nooit aan de beurt: de eerste regel die past, wint.

**c.** (T2) Bovenaan: alles wordt geblokkeerd, ook het web, dus niets werkt meer. Ontbreekt hij: een pakketje waar geen regel bij past, wordt niet geblokkeerd door een regel; wat er dan gebeurt, hangt van de firewall af, en er zijn firewalls die dan toelaten. Daarom schrijf je hem altijd onderaan.

**d.** (I) De firewall leest alleen de koppen: Van (kop internet) en poort (kop transport). Poort 443 is toegestaan voor iedereen, en de inhoud is versleuteld, dus hij kan niet zien wat erin zit. Een aanvaller die zich aan de regels houdt, komt erdoor. Dit is de grens van de firewall.

**e.** (T2) Regel 2 wordt: "toelaten, Van 10.0.0.0/24, poort 22".

**f.** (T2) De /24 houdt de eerste drie getallen vast (10.0.0): de adressen 10.0.0.0 tot en met 10.0.0.255, dus 256 adressen.

**g.** (T2) Bij /24: nee. 10.0.1.5 heeft als derde getal 1 en valt er niet onder: regel 3 blokkeert. Bij /22: ja. Met /22 blijven 22 bits vast: het derde getal mag 0 tot en met 3 zijn (10.0.0.0 tot en met 10.0.3.255), dus 10.0.1.5 wordt wel toegelaten (regel 2). Veelgemaakte fout: denken dat /24 24 adressen betekent (L2.1).

## Opdracht 3

**a.** (T1) Twee van de volgende: de verbinding met deze server is versleuteld; een veranderd pakketje wordt gemerkt; de server heeft een certificaat voor de naam `inlog-bank-sam.example`.

**b.** (T1) Dat de site van de bank is. Ook dat de site te vertrouwen is. Ook dat er niets kwaadaardigs op staat. Het slotje zegt niets over wie de naam heeft aangevraagd, alleen dat het certificaat bij deze naam hoort.

**c.** (T2) Eén van: het adres vergelijken met het adres dat hij van de bank kent; de bank openen via de eigen app of via een link die hij zelf heeft opgeslagen; de sms niet vertrouwen en bellen met de bank. (F4.1: de mens als schakel.)

**d.** (I) De tussenman heeft geen certificaat dat op de naam `bank-van-sam.example` staat en door een vertrouwde instantie is ondertekend. Zijn eigen certificaat heeft een andere naam, of is niet ondertekend door iemand die de browser vertrouwt. De browser waarschuwt dan. Dat geldt ook als de tussenman Sam via een vals DNS-antwoord naar zijn eigen adres stuurt: het certificaat hoort bij de naam, niet bij het adres. Voor de bank-naam kan hij het niet vals krijgen.

## Opdracht 4

**a.** (T1)

| | Zonder VPN | Met VPN |
| --- | --- | --- |
| De café-wifi | met welke sites Sam praat | alleen onleesbaar verkeer naar de VPN-server |
| De provider | met welke sites Sam praat | alleen onleesbaar verkeer naar de VPN-server |
| De VPN-aanbieder | niets (geen VPN) | met welke sites Sam praat |
| De site zelf | het adres van Sam | het adres van de VPN-server |

**b.** (T2) Op een wifi die je niet vertrouwt, of om thuis op het schoolnetwerk te komen.

**c.** (T2) Een VPN lost niets op bij een site met een nepformulier (phishing), malware op de laptop zelf, of een aanbieder die zelf meekijkt. Een VPN maakt je ook niet anoniem: je vertrouwt nu de aanbieder.

## Opdracht 5

```python
def beslis(pakket, regels):
    for regel in regels:
        if past(pakket, regel):
            return regel["actie"]
    return "blokkeren"
```

**a.** (T1) `toelaten` en `blokkeren` (uitvoer gecontroleerd met Python 3).

**b.** (T1) `False`. De eerste `if` in `past` geeft dat: de regel noemt `10.0.0.5`, het pakketje komt van `10.0.0.6`, dus `regel["van"] != pakket["van"]`.

**c.** (T2) Bijvoorbeeld `{"actie": "toelaten", "van": "10.0.0.6", "poort": 22}`. `past` geeft dan `True`.

**d.** (T2) Zie de code hierboven.

**e.** (T2) Elk pakketje geeft `blokkeren`.

**f.** (T2) De eerste regel die past, wint: de volgorde is alles. Draai het met de zes pakketjes van slide 4: allemaal blokkeren.

**g.** (T2) Boven de laatste regel, bijvoorbeeld op plek 3: `{"actie": "toelaten", "van": "elk", "poort": 25}`. Eronder wordt hij nooit bereikt.

## Opdracht 6

**a.** (I) De browser controleert of het certificaat is ondertekend door een instantie die hij kent, en of de naam in het certificaat gelijk is aan de naam van de site.

**b.** (I) Een eigen sleutelpaar van de tussenman heeft geen handtekening van zo'n instantie op de naam van de bank, dus de browser weigert.

**c.** (I) Dan kan een nepsite een geldig slotje op de naam van de bank krijgen.

**d.** (I) Het vertrouwen in het slotje rust op de instanties; als één faalt, klopt de belofte niet meer, en browsers kunnen zo'n instantie dan niet meer vertrouwen.

**e.** (I) Een VPN beveiligt alleen het stuk tussen jou en de VPN-server. Wat daarna gebeurt, tussen de VPN-server en de site, valt er niet onder; dat moet TLS doen.

**f.** (I) Ja: Sam haalt de publieke sleutel van de bank zelf op, bijvoorbeeld aan de balie, of de app van de bank heeft hem ingebouwd. Het nadeel: dat moet voor elke site apart, en bij miljoenen sites werkt dat niet.

## Exit-ticket

1. (T1) Doel 1. Bijvoorbeeld "toelaten, Van elk, poort 443", met als laatste regel "blokkeren, Van elk, elke poort". Veelgemaakte fouten: de blokkeerregel bovenaan zetten (dan wordt alles geblokkeerd), of geen laatste regel schrijven.
2. (R) Doel 2. Versleuteld, niet veranderd en de naam klopt. Bonus: het slotje zegt niet dat de site te vertrouwen is. Veelgemaakte fouten: "de site is veilig" of "er zit geen virus op".
3. (T1) Doel 3. Wie meekijkt verschuift van de wifi naar de VPN-aanbieder; een VPN maakt een site niet veiliger en je niet anoniem. Veelgemaakte fouten: "dan ziet niemand meer wat ik doe" of "dan ben ik beschermd tegen virussen".
4. Eigen antwoord, geen label. Gebruik deze antwoorden voor het begin van L4.3.
