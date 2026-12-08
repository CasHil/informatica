# Werkblad B4.5: Grammatica en automaat

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Afspraken: een **hoofdletter** is een nonterminal, een **kleine letter** is een terminal (komt in het woord), **S** is het startsymbool, en **ε** is het lege woord: een regel `A → ε` betekent dat A mag verdwijnen, dus dat het woord hier mag stoppen. In een automaat is een nonterminal een toestand, een regel `A → aB` een pijl van A naar B met a, en een regel `A → ε` maakt A tot een eindtoestand. S is de begintoestand.

## Opdracht 1: samen (even aantal a's)

Deze automaat accepteert woorden met een even aantal a's. S is begin- en eindtoestand.

![Automaat met S en T: a wisselt tussen S en T, b blijft](afb/even-a-grammatica.svg)

**a.** De pijl van S naar T met a hoort bij `S → aT`.

**b.** De twee pijlen die uit T vertrekken: `T → ....` en `T → ....`

**c.** De andere pijl uit S: `S → ....` De regel voor de eindtoestand: `S → ....`

**d.** Leid het woord **abab** af met jouw regels. Het begin is al gedaan.

S ⇒ aT ⇒ ..................................................................

## Opdracht 2: van grammatica naar automaat

De regels:

```text
S → aS
S → bT
T → aT
T → bT
T → ε
```

**a.** Teken de automaat. Welke toestand is de begintoestand? Welke is een eindtoestand?

**b.** Welke woorden accepteert de automaat? Zet een kruisje bij die woorden: abba, aaa, b, ab, het lege woord. Schrijf voor elk woord de toestanden op.

**c.** Beschrijf de taal in één zin. Schrijf er ook een reguliere expressie voor op (zie B4.4).

## Opdracht 3: kan een regel een pijl zijn?

Een regel wordt een pijl (of een eindtoestand) alleen als de nonterminal helemaal achteraan staat. Kruis aan.

| regel | pijl of eindtoestand? | reden |
| --- | --- | --- |
| `A → aB` | ja / nee | |
| `A → ε` | ja / nee | |
| `S → aSb` | ja / nee | |
| `A → bA` | ja / nee | |
| `S → (S)S` | ja / nee | |

## Opdracht 4: haakjes (verdieping, basis thuis)

Een grammatica voor haakjes die kloppen:

```text
S → (S)S
S → ε
```

**a.** Leid `()()` af. Begin: S ⇒ (S)S ⇒ ...

**b.** Leid `(())` af.

**c.** In welke regel staat een nonterminal niet helemaal achteraan? Waarom kan die regel geen pijl zijn?

**d.** Leg in drie of vier zinnen uit waarom geen eindige automaat alle goede haakjeswoorden herkent. Gebruik het duivenhokargument uit B3.5.

## Opdracht 5: kies de beschrijving die past

Kies voor elke taal: volstaat een **patroon of automaat**, of heb je een **grammatica met nesten** nodig? Schrijf in één zin waarom en gebruik het woord "grens" of "onbegrensd".

| | taal | past | reden |
| --- | --- | --- | --- |
| a | een postcode (vier cijfers, twee letters) | patroon / grammatica | |
| b | woorden met een even aantal b's | patroon / grammatica | |
| c | haakjes die kloppen | patroon / grammatica | |
| d | evenveel a's als b's, eerst alle a's | patroon / grammatica | |
| e | HTML-tags die netjes sluiten, zoals `<b><i>tekst</i></b>` | patroon / grammatica | |
| f | een tijd zoals 9:05 | patroon / grammatica | |
| g | woorden die achterstevoren hetzelfde zijn (abba, aba) | patroon / grammatica | |

## Opdracht 6: extra (palindromen)

Schrijf een grammatica voor alle woorden van a's en b's die hetzelfde blijven als je ze omdraait: het lege woord, a, b, aa, bb, aba, abba, bab, ...

Tip: een palindroom begint en eindigt met dezelfde letter, en wat ertussen zit, is zelf weer een palindroom. Leid **abba** af met je regels. Waar staat de S?
