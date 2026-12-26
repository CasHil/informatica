# Werkblad B4.5: Grammatica en automaat vergelijken

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ziet hoe regels en een tekening bij elkaar horen, en wanneer alleen regels genoeg zijn.

> **Woorden.** Een **hoofdletter** is een nonterminal, een **kleine letter** is een terminal: die komt in het woord. **S** is het startsymbool. **ε** is het lege woord: met de regel `A → ε` verdwijnt A en komt er niets voor in de plaats. Staan er nog andere hoofdletters, dan ga je daarmee verder.

> **Van regel naar automaat.** Een nonterminal is een toestand, en S is de begintoestand. De regel `A → aB` is een pijl van A naar B met a. De regel `A → ε` maakt van A een eindtoestand. Staat de nonterminal in het midden, zoals in `S → aSb`, dan zitten stukken in elkaar: dat heet **nesten**.

## Opdracht 1: voorspel, pas aan en schrijf de regels bij een automaat

Deze grammatica heeft startsymbool S.

```text
S → aA
A → aA
A → bB
B → bB
B → ε
```

**a.** Voorspel welke van deze woorden je met de regels kunt afleiden: ab, aab, ba, a. ..............................

**b.** Pas de regels aan, zodat ook het woord a erbij hoort. Schrijf op welke regel je toevoegt. ..............................


Deze automaat accepteert woorden met een even aantal a's. S is de begintoestand en ook een eindtoestand.

![Automaat met S en T: a wisselt tussen S en T, b blijft](afb/even-a-grammatica.svg)

**c.** Schrijf de regel bij de pijl van S naar T. ..............................

**d.** Schrijf de regels bij de twee pijlen die uit T vertrekken. ..............................

**e.** Schrijf de regel bij de lus op S. ..............................

**f.** S is een eindtoestand. Schrijf de regel die daarbij hoort. ..............................

**g.** Leid het woord **abab** af met jouw regels. Het begin staat er al.

S ⇒ aT ⇒ ..................................................................

## Opdracht 2: teken de automaat bij een grammatica

```text
S → aS
S → bT
T → aT
T → bT
T → ε
```

**a.** Teken de automaat op de achterkant. Geef de begintoestand een pijl en de eindtoestand een dubbele cirkel.

**b.** Laat elk woord door je automaat lopen. Vul de tabel in.

| woord | toestanden | geaccepteerd? |
| --- | --- | --- |
| abba | | ja / nee |
| aaa | | ja / nee |
| b | | ja / nee |
| ab | | ja / nee |
| het lege woord | | ja / nee |

**c.** Beschrijf de taal in één zin.

..................................................................................

**d.** Schrijf een patroon voor deze taal (zie de vorige les). ..............................

## Opdracht 3: kan een regel een pijl worden? (basis)

Een regel wordt een pijl als rechts één terminal staat met daarachter één nonterminal, en verder niets. Staat rechts alleen ε, dan wordt het een eindtoestand. Omcirkel ja of nee en schrijf de reden op.

| regel | pijl of eindtoestand? | reden |
| --- | --- | --- |
| `A → aB` | ja / nee | |
| `A → ε` | ja / nee | |
| `S → aSb` | ja / nee | |
| `A → bA` | ja / nee | |
| `S → (S)S` | ja / nee | |

## Opdracht 4: haakjes

Een grammatica voor haakjes die kloppen:

```text
S → (S)S
S → ε
```

**a.** Leid `()()` af. Het begin staat er al.

S ⇒ (S)S ⇒ ..................................................................

**b.** Leid `(())` af.

S ⇒ ..................................................................

**c.** In welke regel staat een nonterminal niet helemaal achteraan? Leg uit waarom die regel geen pijl kan zijn.

..................................................................................

Hoe zorgt die regel ervoor dat er precies evenveel `(` als `)` komen?

..................................................................................

**d.** Leg in drie of vier zinnen uit waarom geen eindige automaat alle goede haakjeswoorden herkent. Gebruik het duivenhokargument uit de les over wat een automaat niet kan: zijn er meer woordbegins dan toestanden, dan eindigen er twee in dezelfde toestand.

Kwijt hoe het ging? Pak het kader van werkblad B3.5 erbij. Vervang elke a door ( en elke b door ).

..................................................................................

..................................................................................

..................................................................................

## Opdracht 5: patroon of grammatica?

Kies bij elke taal: is een **patroon** (of automaat) genoeg, of heb je een **grammatica** nodig? Schrijf de reden op en gebruik daarin het woord "grens" of "onbegrensd".

| | taal | nodig | reden |
| --- | --- | --- | --- |
| a | een postcode (vier cijfers, twee letters) | patroon / grammatica | |
| b | woorden met een even aantal b's | patroon / grammatica | |
| c | haakjes die kloppen | patroon / grammatica | |
| d | evenveel a's als b's, eerst alle a's | patroon / grammatica | |
| e | HTML-tags die netjes sluiten, zoals `<b><i>tekst</i></b>` | patroon / grammatica | |
| f | een tijd zoals 9:05 | patroon / grammatica | |
| g | woorden die achterstevoren hetzelfde zijn (abba, aba) | patroon / grammatica | |

## Opdracht 6: een grammatica voor palindromen (extra)

Een palindroom blijft hetzelfde als je het omdraait: het lege woord, a, b, aa, bb, aba, abba, bab, … Een palindroom begint en eindigt met dezelfde letter, en wat ertussen zit, is zelf weer een palindroom.

**a.** Schrijf een grammatica voor alle palindromen van a's en b's.

..................................................................................

**b.** Leid **abba** af met je regels.

S ⇒ ..................................................................

**c.** Waar in je regels staat de S? ..............................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Begin elk woord bij S. Met welke letter moet het dus beginnen?
- **Opdracht 1, hint 2.** Bij c: een regel is `links → letter en dan de toestand waar de pijl aankomt`.
- **Opdracht 1, hint 3.** Bij g begint het zo: `S ⇒ aT ⇒ abT`. Welke regel van T heeft een a?
- **Opdracht 2, hint 1.** Hoeveel verschillende hoofdletters zie je? Zoveel cirkels teken je.
- **Opdracht 2, hint 2.** `S → aS` is een pijl van S terug naar S. Welke regel zegt waar het woord mag stoppen?
- **Opdracht 3, hint 1.** Staat rechts precies één kleine letter met daarachter één hoofdletter? Of alleen ε?
- **Opdracht 3, hint 2.** Bij `S → aSb`: wat komt er na de S nog?
- **Opdracht 4, hint 1.** Vervang steeds eerst de linkse S.
- **Opdracht 4, hint 2.** Bij b: de eerste S tussen de haakjes moet zelf weer `(S)S` worden.
- **Opdracht 4, hint 3.** Bij d: kijk naar de woordbegins `(`, `((`, `(((`. Wat moet de automaat daarvan onthouden?
- **Opdracht 5, hint 1.** Vraag bij elke taal: hoeveel moet je hoogstens onthouden?
- **Opdracht 5, hint 2.** Een vaste vorm, zoals vier cijfers, heeft een grens. Haakjes in haakjes kunnen altijd dieper.
- **Opdracht 6, hint 1.** Haal van `abba` de eerste en de laatste letter weg. Wat houd je over?
- **Opdracht 6, hint 2.** Eén regel is `S → aSa`. Welke regel doet hetzelfde met b, en wanneer stop je?
