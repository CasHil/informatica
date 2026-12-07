# Je bestand voor les L3.2. Zet consensus.py in dezelfde map en draai dit bestand.
from consensus import proef, pat_kans


def meerderheid(n):
    """Hoeveel ja's zijn een meerderheid van n knopen? Meer dan de helft van alle n."""
    return None


def kan_besluiten(n, uitgevallen):
    """Kan de groep nog een besluit nemen als er `uitgevallen` knopen uit zijn?"""
    return None


print(meerderheid(5))              # moet 3 zijn
print(kan_besluiten(5, 2))         # moet True zijn
print(kan_besluiten(5, 3))         # moet False zijn
proef(5, 3)
