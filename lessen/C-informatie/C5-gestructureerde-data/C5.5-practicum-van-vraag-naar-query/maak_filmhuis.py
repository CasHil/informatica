"""Maakt filmhuis.sql: een verzonnen database van een klein filmhuis voor practicum C5.5.

Gebruik:  python3 maak_filmhuis.py
Alles is verzonnen: films, klanten en aantallen. De uitkomst staat vast (vaste seed), en
filmhuis.sql is het bestand dat de klas gebruikt. Draai dit script alleen als je de
gegevens wilt aanpassen; controleer daarna de antwoorden in antwoorden.md opnieuw.
"""
import random

rng = random.Random(2611)

# (titel, genre, duur_min, jaar)
films = [
    ("Zomerstorm", "drama", 118, 2024),
    ("De Laatste Trein", "thriller", 104, 2025),
    ("Pixelpret", "animatie", 87, 2025),
    ("Kapitein Knoop", "animatie", 92, 2023),
    ("Nachtbloei", "drama", 141, 2022),
    ("Het Grote Raadsel", "thriller", 126, 2024),
    ("Stofjes", "documentaire", 78, 2025),
    ("Lente in Delft", "komedie", 96, 2024),
    ("Robot Rik", "animatie", 83, 2026),
    ("Vuurlijn", "actie", 132, 2026),
    ("De Zwemles", "komedie", 101, 2023),
    ("Zilveren Maan", "sciencefiction", 155, 2026),
    ("Zeeslag", "actie", 109, 2026),  # nog niet geprogrammeerd: geen voorstellingen
]

zalen = [("Zaal Rood", 60), ("Zaal Blauw", 40), ("Zaal Groen", 24)]

# Per film: aantal voorstellingen (0 = nog niet geprogrammeerd), zaal (1 tot 3), prijs, bezetting (van, tot), gemiddeld aantal sterren.
# De getallen zijn zo gekozen dat "het populairste" drie verschillende films oplevert:
#   meeste kaartjes: Pixelpret, meeste omzet: Zilveren Maan, hoogste waardering: Stofjes.
plan = {
    1: (4, 2, 10.00, (0.55, 0.80), 3.6),
    2: (4, 2, 10.00, (0.50, 0.75), 3.4),
    3: (9, 1, 7.50, (0.70, 0.95), 3.9),
    4: (5, 2, 7.50, (0.55, 0.85), 3.7),
    5: (3, 3, 10.00, (0.60, 0.90), 4.1),
    6: (4, 2, 10.00, (0.45, 0.70), 3.2),
    7: (3, 3, 9.00, (0.85, 1.00), 4.7),
    8: (5, 2, 10.00, (0.60, 0.85), 3.8),
    9: (5, 2, 7.50, (0.60, 0.85), 3.5),
    10: (5, 1, 11.50, (0.45, 0.70), 3.3),
    11: (3, 2, 10.00, (0.40, 0.65), 3.0),
    12: (6, 1, 14.00, (0.70, 0.95), 4.0),
    13: (0, 1, 10.00, (0.50, 0.70), 3.5),
}
dagen = [f"2026-11-{d:02d}" for d in range(16, 30)]
tijden = ["14:00", "16:30", "19:30", "21:45"]

voornamen = ["Sam", "Noor", "Daan", "Yara", "Milan", "Lotte", "Ravi", "Fenna", "Mees", "Eva",
             "Jesse", "Lina", "Thijs", "Roos", "Tim", "Sara", "Bram", "Isa", "Luuk", "Zoë"]
# Utrecht heeft de meeste klanten, maar de klanten uit Zeist kopen vaker een kaartje:
# "waar wonen de meeste bezoekers?" heeft dus twee antwoorden, afhankelijk van wat je telt.
plaatsen = ["Utrecht"] * 18 + ["Houten"] * 12 + ["Zeist"] * 10 + ["Bunnik"] * 8 + ["De Bilt"] * 6 + ["Driebergen"] * 6
rng.shuffle(plaatsen)
klanten = [(i + 1, voornamen[i % len(voornamen)], plaatsen[i]) for i in range(60)]
gewicht = [2.5 if k[2] == "Zeist" else 1.0 for k in klanten[:-3]]

gebruikt = set()
voorstellingen = []
for film_id, (n, zaal, prijs, _, _) in plan.items():
    for _ in range(n):
        while True:
            sleutel = (zaal, rng.choice(dagen), rng.choice(tijden))
            if sleutel not in gebruikt:
                gebruikt.add(sleutel)
                break
        voorstellingen.append((film_id, sleutel[0], sleutel[1], sleutel[2], prijs))
voorstellingen.sort(key=lambda v: (v[2], v[3], v[1]))

kaartjes = []
for vid, (film_id, zaal, datum, tijd, prijs) in enumerate(voorstellingen, 1):
    _, _, _, (laag, hoog), gemiddeld = plan[film_id][0], plan[film_id][1], plan[film_id][2], plan[film_id][3], plan[film_id][4]
    stoelen = zalen[zaal - 1][1]
    aantal = max(1, round(rng.uniform(laag, hoog) * stoelen))
    for _ in range(aantal):
        klant = rng.choices(range(1, len(klanten) - 2), weights=gewicht)[0]  # de laatste drie klanten kochten nog niets
        sterren = min(5, max(1, round(rng.gauss(gemiddeld, 0.8))))
        kaartjes.append((vid, klant, sterren))


def sql(waarde):
    return "'" + waarde.replace("'", "''") + "'" if isinstance(waarde, str) else str(waarde)


def rijen(tabel, kolommen, data):
    uit = [f"INSERT INTO {tabel} ({', '.join(kolommen)}) VALUES"]
    uit.append(",\n".join("    (" + ", ".join(sql(x) for x in r) + ")" for r in data) + ";")
    return "\n".join(uit)


kop = f"""-- filmhuis.sql: een verzonnen database van een klein filmhuis, voor practicum C5.5.
-- Alle films, klanten en aantallen zijn verzonnen. Gemaakt met maak_filmhuis.py.
-- Gebruik (SQLite): sqlite3 filmhuis.db < filmhuis.sql
-- of plak het hele script in een browsertool zoals sqliteonline.com en druk op Run.
--
-- Vijf tabellen, {len(films) + len(zalen) + len(voorstellingen) + len(klanten) + len(kaartjes)} rijen:
--   films ({len(films)})  zalen ({len(zalen)})  voorstellingen ({len(voorstellingen)})  klanten ({len(klanten)})  kaartjes ({len(kaartjes)})
-- Een voorstelling is een film in een zaal op een datum en tijd. Een kaartje is van een klant voor
-- een voorstelling; sterren (1 tot 5) geeft de bezoeker bij het weggaan op een zuil.

DROP TABLE IF EXISTS kaartjes;
DROP TABLE IF EXISTS voorstellingen;
DROP TABLE IF EXISTS klanten;
DROP TABLE IF EXISTS zalen;
DROP TABLE IF EXISTS films;

CREATE TABLE films (
    film_id  INTEGER PRIMARY KEY,
    titel    TEXT NOT NULL,
    genre    TEXT NOT NULL,
    duur_min INTEGER NOT NULL,
    jaar     INTEGER NOT NULL
);

CREATE TABLE zalen (
    zaal_id INTEGER PRIMARY KEY,
    naam    TEXT NOT NULL,
    stoelen INTEGER NOT NULL
);

CREATE TABLE klanten (
    klant_id   INTEGER PRIMARY KEY,
    voornaam   TEXT NOT NULL,
    woonplaats TEXT NOT NULL
);

CREATE TABLE voorstellingen (
    voorstelling_id INTEGER PRIMARY KEY,
    film_id         INTEGER NOT NULL REFERENCES films(film_id),
    zaal_id         INTEGER NOT NULL REFERENCES zalen(zaal_id),
    datum           TEXT NOT NULL,   -- jaar-maand-dag, zo sorteert het goed
    tijd            TEXT NOT NULL,
    prijs           REAL NOT NULL
);

CREATE TABLE kaartjes (
    kaartje_id      INTEGER PRIMARY KEY,
    voorstelling_id INTEGER NOT NULL REFERENCES voorstellingen(voorstelling_id),
    klant_id        INTEGER NOT NULL REFERENCES klanten(klant_id),
    sterren         INTEGER NOT NULL
);
"""
delen = [
    kop,
    rijen("films", ["film_id", "titel", "genre", "duur_min", "jaar"], [(i + 1, *f) for i, f in enumerate(films)]),
    rijen("zalen", ["zaal_id", "naam", "stoelen"], [(i + 1, *z) for i, z in enumerate(zalen)]),
    rijen("klanten", ["klant_id", "voornaam", "woonplaats"], klanten),
    rijen("voorstellingen", ["voorstelling_id", "film_id", "zaal_id", "datum", "tijd", "prijs"],
          [(i + 1, *v) for i, v in enumerate(voorstellingen)]),
    rijen("kaartjes", ["kaartje_id", "voorstelling_id", "klant_id", "sterren"],
          [(i + 1, *k) for i, k in enumerate(kaartjes)]),
]
with open("filmhuis.sql", "w", encoding="utf-8") as f:
    f.write("\n\n".join(delen) + "\n")
print("filmhuis.sql geschreven:", len(voorstellingen), "voorstellingen,", len(kaartjes), "kaartjes")
