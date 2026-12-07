# Hoe lang duurt het voor de kamer 19 graden of warmer is?
# We rekenen per kwartier. De ketel zet bij vol vermogen 1 graad per kwartier erbij.
START = 12      # temperatuur van de kamer in graden
DOEL = 19       # zo warm moet de kamer zijn


def kwartieren_aan_uit(instelling):
    """Aan-uit-model: de ketel loopt op vol vermogen tot de kamer de instelling haalt."""
    kamer = START
    kwartieren = 0
    while kamer < DOEL:
        kamer = kamer + 1
        kwartieren = kwartieren + 1
    return kwartieren


def kwartieren_kraan(instelling):
    """Kraanmodel: hoe meer je de instelling boven de kamer zet, hoe meer warmte."""
    kamer = START
    kwartieren = 0
    while kamer < DOEL:
        erbij = (instelling - kamer) / 10
        if erbij > 1:
            erbij = 1
        kamer = kamer + erbij
        kwartieren = kwartieren + 1
    return kwartieren


for instelling in (20, 25, 30):
    print(instelling, kwartieren_aan_uit(instelling), kwartieren_kraan(instelling))
