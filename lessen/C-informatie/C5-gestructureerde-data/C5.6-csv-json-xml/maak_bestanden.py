"""Maakt de bestanden voor C5.6 uit schooldb.sql: dezelfde leerlingen als CSV, JSON en XML.

Gebruik:  python3 maak_bestanden.py   (in deze map; schrijft de zes bestanden hieronder)
  leerlingen.csv / .json / .xml   de acht leerlingen, plat: dezelfde rijen in drie vormen
  cijfers.csv                     een rij per cijfer (plat)
  cijfers.json / cijfers.xml      een leerling met een lijst cijfers erin (genest)
Alles is verzonnen. De bestanden die in de les gebruikt worden staan al in deze map.
"""
import csv
import json
import sqlite3
import xml.etree.ElementTree as ET
from pathlib import Path

hier = Path(__file__).parent
db = sqlite3.connect(":memory:")
db.executescript((hier / "schooldb.sql").read_text(encoding="utf-8"))

leerlingen = [dict(zip(("leerling_id", "voornaam", "klas", "woonplaats"), r))
              for r in db.execute("SELECT leerling_id, voornaam, klas, woonplaats FROM leerlingen ORDER BY leerling_id")]
cijfers = [dict(zip(("leerling_id", "vak", "cijfer", "datum"), r))
           for r in db.execute("SELECT cijfers.leerling_id, vakken.naam, cijfers.cijfer, cijfers.datum "
                               "FROM cijfers JOIN vakken ON cijfers.vak_id = vakken.vak_id ORDER BY cijfer_id")]

# leerlingen: dezelfde acht rijen in drie vormen
with open(hier / "leerlingen.csv", "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(leerlingen[0]), lineterminator="\n")
    w.writeheader()
    w.writerows(leerlingen)
(hier / "leerlingen.json").write_text(json.dumps(leerlingen, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
wortel = ET.Element("leerlingen")
for l in leerlingen:
    el = ET.SubElement(wortel, "leerling")
    for sleutel, waarde in l.items():
        ET.SubElement(el, sleutel).text = str(waarde)
ET.indent(wortel)
ET.ElementTree(wortel).write(hier / "leerlingen.xml", encoding="utf-8", xml_declaration=True)

# cijfers: plat (CSV) tegenover genest (JSON, XML)
with open(hier / "cijfers.csv", "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(cijfers[0]), lineterminator="\n")
    w.writeheader()
    w.writerows(cijfers)
genest = []
for l in leerlingen:
    mijn = [{"vak": c["vak"], "cijfer": c["cijfer"]} for c in cijfers if c["leerling_id"] == l["leerling_id"]]
    genest.append({"voornaam": l["voornaam"], "klas": l["klas"], "cijfers": mijn})
(hier / "cijfers.json").write_text(json.dumps(genest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
wortel = ET.Element("leerlingen")
for l in genest:
    el = ET.SubElement(wortel, "leerling")
    ET.SubElement(el, "voornaam").text = l["voornaam"]
    ET.SubElement(el, "klas").text = l["klas"]
    lijst = ET.SubElement(el, "cijfers")
    for c in l["cijfers"]:
        ET.SubElement(lijst, "cijfer", vak=c["vak"]).text = str(c["cijfer"])
ET.indent(wortel)
ET.ElementTree(wortel).write(hier / "cijfers.xml", encoding="utf-8", xml_declaration=True)
print("klaar")
