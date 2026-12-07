"""De leesclub: dezelfde gegevens als document en als graaf.

Zet dit bestand en boeken.json in dezelfde map en start het.
Alle namen en titels zijn verzonnen.
"""
import json

# 1. De documenten: een lijst van dictionaries, rechtstreeks uit een JSON-bestand.
with open("boeken.json", encoding="utf-8") as bestand:
    boeken = json.load(bestand)

# 2. De graaf: wie is bevriend met wie, en wie las welk boek.
vrienden = {
    "Sam": ["Noor", "Daan"],
    "Noor": ["Sam", "Yara"],
    "Daan": ["Sam", "Milan"],
    "Yara": ["Noor", "Milan"],
    "Milan": ["Daan", "Yara", "Lotte"],
    "Lotte": ["Milan"],
}
gelezen = {
    "Sam": ["Het stille meer"],
    "Noor": ["Code en koffie", "Sterrenkijken"],
    "Daan": ["Het stille meer", "Sterrenkijken"],
    "Yara": ["Code en koffie"],
    "Milan": ["Sterrenkijken"],
    "Lotte": [],
}


def pagina_totaal(boeken):
    totaal = 0
    for boek in boeken:
        if "paginas" in boek:
            totaal = totaal + boek["paginas"]
    return totaal


def tips(naam):
    """Boeken die vrienden lazen en jij nog niet."""
    uitkomst = []
    for vriend in vrienden[naam]:
        for boek in gelezen[vriend]:
            if boek not in gelezen[naam] and boek not in uitkomst:
                uitkomst.append(boek)
    return uitkomst


print("Aantal pagina's samen:", pagina_totaal(boeken))
print("Tips voor Sam:", tips("Sam"))
