"""Zet de drie Turtle-bestanden om in een SQLite-database met één tabel `triples`.

Gebruik:  python3 naar_sql.py        (maakt triples.db in deze map)
Daarna kun je er SQL op loslaten, bijvoorbeeld met sqlite3 of met Python.
Voorvoegsel ex: en aanhalingstekens laat het weg, zodat de kolommen leesbaar blijven.
"""
import sqlite3
import sparql

verbinding = sqlite3.connect("triples.db")
verbinding.execute("DROP TABLE IF EXISTS triples")
verbinding.execute("CREATE TABLE triples (onderwerp TEXT, predicaat TEXT, voorwerp TEXT, bron TEXT)")
for bron in ["school", "club", "gemeente"]:
    with open(bron + ".ttl", encoding="utf-8") as f:
        for onderwerp, predicaat, voorwerp in sparql.lees_turtle(f.read()):
            rij = [sparql.toon(x) .strip('"') for x in (onderwerp, predicaat, voorwerp)]
            verbinding.execute("INSERT INTO triples VALUES (?, ?, ?, ?)", rij + [bron])
verbinding.commit()
aantal = verbinding.execute("SELECT COUNT(*) FROM triples").fetchone()[0]
print(aantal, "triples in triples.db")
