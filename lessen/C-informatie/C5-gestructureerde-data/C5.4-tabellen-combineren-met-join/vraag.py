"""Stel vragen aan de schooldatabase met SQL.

Zet dit bestand in dezelfde map als schooldb.sql en start het.
  python3 vraag.py                       typ een vraag; een lege regel stopt
  python3 vraag.py "SELECT * FROM vakken"   een enkele vraag
Een vraag mag over meer regels staan: sluit af met een puntkomma (;) of een lege regel.
Elke keer begin je met een verse database, dus je kunt niets kapotmaken.
"""
import sqlite3
import sys
from pathlib import Path

SCRIPT = Path(__file__).with_name("schooldb.sql")


def nieuwe_database():
    db = sqlite3.connect(":memory:")
    db.executescript(SCRIPT.read_text(encoding="utf-8"))
    return db


def toon(kolommen, rijen):
    tekst = [[("NULL" if v is None else str(v)) for v in rij] for rij in rijen]
    breedte = [len(k) for k in kolommen]
    for rij in tekst:
        for i, cel in enumerate(rij):
            breedte[i] = max(breedte[i], len(cel))
    print("  ".join(k.ljust(b) for k, b in zip(kolommen, breedte)))
    print("  ".join("-" * b for b in breedte))
    for rij in tekst:
        print("  ".join(c.ljust(b) for c, b in zip(rij, breedte)))
    print(f"({len(rijen)} rij)" if len(rijen) == 1 else f"({len(rijen)} rijen)")


def vraag(db, tekst):
    try:
        cursor = db.execute(tekst)
        rijen = cursor.fetchall()
    except sqlite3.Error as fout:
        print("Fout:", fout)
        return
    if cursor.description is None:
        print("Gedaan.")
    else:
        toon([d[0] for d in cursor.description], rijen)


def main():
    db = nieuwe_database()
    if len(sys.argv) > 1:
        vraag(db, " ".join(sys.argv[1:]))
        return
    print("Typ een vraag. Lege regel om te stoppen.")
    while True:
        regel = input("sql> ").strip()
        if not regel:
            break
        while not regel.endswith(";") and (volgende := input("...  ").strip()):
            regel += " " + volgende
        vraag(db, regel)
        print()


if __name__ == "__main__":
    main()
