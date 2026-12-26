besluiten = [
    {"wijk": "A", "cijfer": 8, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 9, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 7, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 8, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 9, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 7, "club": "nee", "toegelaten": False},
    {"wijk": "A", "cijfer": 5, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 6, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 6, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 5, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 4, "club": "nee", "toegelaten": False},
    {"wijk": "A", "cijfer": 6, "club": "ja", "toegelaten": False},
    {"wijk": "B", "cijfer": 8, "club": "nee", "toegelaten": True},
    {"wijk": "B", "cijfer": 9, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 7, "club": "nee", "toegelaten": True},
    {"wijk": "B", "cijfer": 8, "club": "ja", "toegelaten": False},
    {"wijk": "B", "cijfer": 9, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 7, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 5, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 6, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 6, "club": "nee", "toegelaten": True},
    {"wijk": "B", "cijfer": 5, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 4, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 6, "club": "ja", "toegelaten": False},
]

def kans(besluiten, kolom, waarde):
    totaal = 0
    toegelaten = 0
    for b in besluiten:
        if b[kolom] == waarde:
            totaal = totaal + 1
            if b["toegelaten"]:
                toegelaten = toegelaten + 1
    return toegelaten, totaal

print(kans(besluiten, "wijk", "A"))
