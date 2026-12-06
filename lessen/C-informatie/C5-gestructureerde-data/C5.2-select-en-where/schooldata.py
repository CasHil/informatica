"""Lees een tabel uit de schooldatabase als lijst van dictionaries (zoals in D1.17).

Zet dit bestand naast schooldb.sql. Gebruik:
  from schooldata import lees_tabel
  leerlingen = lees_tabel("leerlingen")
  print(leerlingen[0])
"""
import sqlite3
from pathlib import Path


def lees_tabel(naam):
    """Geeft de rijen van tabel `naam` als lijst van dictionaries; de kolomnamen zijn de sleutels."""
    db = sqlite3.connect(":memory:")
    db.row_factory = sqlite3.Row
    db.executescript(Path(__file__).with_name("schooldb.sql").read_text(encoding="utf-8"))
    return [dict(rij) for rij in db.execute(f"SELECT * FROM {naam}")]
