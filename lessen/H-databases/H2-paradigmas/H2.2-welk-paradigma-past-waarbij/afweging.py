"""Dezelfde boeken als documenten en als tabellen: wat kost een wijziging, wat kost lezen?

Zet dit bestand in een map en start het (bijvoorbeeld in Thonny). Er is niets te installeren:
sqlite3 zit bij Python. Alle namen en titels zijn verzonnen.
De tabellen leven alleen in het geheugen, dus je kunt niets kapotmaken.
"""
import sqlite3

# Wie krijgt een andere naam? Verander dit gerust.
OUD = "Eva Lind"
NIEUW = "Eva Dekker"

# 1. De documenten: elk boek is een dictionary, de auteurs staan er als namen in.
boeken = [
    {"titel": "Het stille meer", "auteurs": ["Eva Lind"], "reviews": [("Sam", 4), ("Daan", 5)]},
    {"titel": "Code en koffie", "auteurs": ["Tim Aarts", "Lisa Mol"], "reviews": [("Noor", 5), ("Yara", 3)]},
    {"titel": "Sterrenkijken", "auteurs": ["Eva Lind"], "reviews": [("Milan", 4)]},
    {"titel": "Nachtvlucht", "auteurs": ["Eva Lind", "Joris Kok"], "reviews": [("Sam", 3)]},
    {"titel": "De Stille Stad", "auteurs": ["Joris Kok"], "reviews": []},
]

# 2. Dezelfde gegevens als tabellen (in het geheugen).
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE auteurs (auteur_id INTEGER PRIMARY KEY, naam TEXT);
CREATE TABLE boeken (boek_id INTEGER PRIMARY KEY, titel TEXT);
CREATE TABLE boek_auteur (boek_id INTEGER, auteur_id INTEGER);
CREATE TABLE reviews (boek_id INTEGER, lezer TEXT, punten INTEGER);
""")
auteur_id = {}
for boek_id, boek in enumerate(boeken, start=1):
    db.execute("INSERT INTO boeken VALUES (?, ?)", (boek_id, boek["titel"]))
    for naam in boek["auteurs"]:
        if naam not in auteur_id:
            auteur_id[naam] = len(auteur_id) + 1
            db.execute("INSERT INTO auteurs VALUES (?, ?)", (auteur_id[naam], naam))
        db.execute("INSERT INTO boek_auteur VALUES (?, ?)", (boek_id, auteur_id[naam]))
    for lezer, punten in boek["reviews"]:
        db.execute("INSERT INTO reviews VALUES (?, ?, ?)", (boek_id, lezer, punten))


def hernoem_in_documenten(oud, nieuw):
    """Loop langs alle documenten en tel hoeveel plekken je aanpast."""
    plekken = 0
    for boek in boeken:
        for i in range(len(boek["auteurs"])):
            if boek["auteurs"][i] == oud:
                boek["auteurs"][i] = nieuw
                plekken = plekken + 1
    return plekken


def hernoem_in_tabel(oud, nieuw):
    """Eén opdracht; het aantal gewijzigde rijen is het aantal plekken."""
    return db.execute("UPDATE auteurs SET naam = ? WHERE naam = ?", (nieuw, oud)).rowcount


def pagina_uit_document(titel):
    for boek in boeken:
        if boek["titel"] == titel:
            return boek


def pagina_uit_tabellen(titel):
    rijen = db.execute("""
        SELECT boeken.titel, auteurs.naam, reviews.lezer, reviews.punten
        FROM boeken
        JOIN boek_auteur ON boek_auteur.boek_id = boeken.boek_id
        JOIN auteurs ON auteurs.auteur_id = boek_auteur.auteur_id
        LEFT JOIN reviews ON reviews.boek_id = boeken.boek_id
        WHERE boeken.titel = ?""", (titel,)).fetchall()
    return rijen


print("Wijzigen")
print(f"  {OUD} wordt {NIEUW}, plekken in de documenten:", hernoem_in_documenten(OUD, NIEUW))
print(f"  {OUD} wordt {NIEUW}, plekken in de tabel:     ", hernoem_in_tabel(OUD, NIEUW))

print("Lezen: de pagina van Code en koffie")
print("  Uit het document, 1 opzoeking:", pagina_uit_document("Code en koffie"))
rijen = pagina_uit_tabellen("Code en koffie")
print("  Uit de tabellen, 3 koppelingen, rijen terug:", len(rijen))
for rij in rijen:
    print("   ", rij)
