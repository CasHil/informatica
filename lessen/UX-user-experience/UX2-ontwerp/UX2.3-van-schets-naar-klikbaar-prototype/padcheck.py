"""Controleert een klikbaar prototype: leidt elke knop ergens heen, en kan elk scherm bereikt worden?

Gebruik (Python 3, zonder installeren):
    python3 padcheck.py klikbaar.html
Zet het bestand in dezelfde map als dit script, of geef het hele pad.
"""
import re
import sys

bestand = sys.argv[1] if len(sys.argv) > 1 else "klikbaar.html"
with open(bestand, encoding="utf-8") as f:
    tekst = f.read()

# De commentaarblokken <!-- ... --> halen we eerst weg, anders tellen voorbeelden mee.
tekst = re.sub(r"<!--.*?-->", "", tekst, flags=re.S)

schermen = re.findall(r'<section[^>]*\bid="([^"]+)"', tekst)
knoppen = re.findall(r'<a[^>]*href="#([^"]*)"', tekst)

print("Schermen:", ", ".join(schermen))
print("Aantal knoppen:", len(knoppen))

fouten = 0
for naam in sorted(set(knoppen)):
    if naam not in schermen:
        print(f"Doodlopende knop: een knop wijst naar '{naam}', maar er is geen scherm met die naam.")
        fouten += 1
for naam in schermen:
    if naam != "start" and naam not in knoppen:
        print(f"Onbereikbaar scherm: geen enkele knop wijst naar '{naam}'.")
        fouten += 1

if fouten == 0:
    print("Het pad klopt: elke knop leidt ergens heen en elk scherm is bereikbaar.")
