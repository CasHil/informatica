"""Het repaircafe: je database bouwen en testen (verwijzingen worden bewaakt).

Zet dit bestand in een map en start het (bijvoorbeeld in Thonny). Je typt SQL achter `sql>`.
De database blijft bewaard in het bestand cafe.db in dezelfde map, ook als je stopt.

  tabellen          laat zien welke tabellen er zijn, met hun kolommen
  @bestand.sql      voert alle SQL in dat bestand uit (bijvoorbeeld @tabellen.sql)
  nieuw             gooit alles weg en begint opnieuw
  (lege regel)      stopt

Een opdracht mag over meer regels staan: sluit af met een puntkomma (;).
Draait ook zonder invoer: python3 bouw.py "SELECT * FROM bezoekers"
"""
import sqlite3
import sys
from pathlib import Path

MAP = Path(__file__).parent
BESTAND = MAP / "cafe.db"


def verbind():
    # isolation_level=None: elke opdracht wordt meteen bewaard
    db = sqlite3.connect(BESTAND, isolation_level=None)
    # SQLite controleert verwijzingen alleen als je dit per verbinding aanzet
    db.execute("PRAGMA foreign_keys = ON")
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


def tabellen(db):
    namen = [r[0] for r in db.execute(
        "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name")]
    if not namen:
        print("Nog geen tabellen.")
    for naam in namen:
        wijst = {v[3]: f"{v[2]}({v[4]})" for v in db.execute(f"PRAGMA foreign_key_list({naam})")}
        kolommen = ", ".join(
            f"{k[1]} {k[2]}" + (" (sleutel)" if k[5] else "") + (" NOT NULL" if k[3] and not k[5] else "")
            + (f" -> {wijst[k[1]]}" if k[1] in wijst else "")
            for k in db.execute(f"PRAGMA table_info({naam})"))
        aantal = db.execute(f"SELECT COUNT(*) FROM {naam}").fetchone()[0]
        print(f"{naam}({kolommen})  {aantal} rijen")


def voer_uit(db, tekst):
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


def voer_bestand_uit(db, naam):
    pad = MAP / naam
    if not pad.is_file():
        print(f"Fout: bestand {naam} staat niet in deze map")
        return
    try:
        db.executescript(pad.read_text(encoding="utf-8"))
        print("Gedaan.")
    except sqlite3.Error as fout:
        print("Fout:", fout)


def main():
    db = verbind()
    if len(sys.argv) > 1:
        voer_uit(db, " ".join(sys.argv[1:]))
        return
    print("Typ SQL. Lege regel om te stoppen. Hulp: tabellen, @bestand.sql, nieuw.")
    while True:
        regel = input("sql> ").strip()
        if not regel:
            break
        if regel == "tabellen":
            tabellen(db)
        elif regel == "nieuw":
            db.close()
            BESTAND.unlink(missing_ok=True)
            db = verbind()
            print("Alles weggegooid.")
        elif regel.startswith("@"):
            voer_bestand_uit(db, regel[1:])
        else:
            while not regel.endswith(";") and (volgende := input("...  ").strip()):
                regel += " " + volgende
            voer_uit(db, regel)
        print()


if __name__ == "__main__":
    main()
