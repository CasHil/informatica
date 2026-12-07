# meten.py: meet de temperatuursensor op pin0 en kijk hoeveel de metingen schommelen.
# Draai dit bestand op de micro:bit (met een sensor op pin0) of op je computer.
# Het eerste blok (tot de streep) is gegeven: het kiest tussen de echte micro:bit en de nabootsing.

try:
    from microbit import *
except ImportError:
    from sim_microbit import *
    import sim_microbit as sim
    from sensor_wereld import Temperatuursensor
    sim.zet_wereld(Temperatuursensor(graden=20.0))
    sim.stil = True
    sim.stop_na = 100_000

# ------------------------------------------------------------------------------------


def meet_gemiddeld(aantal):
    """Meet aantal keer en geef het gemiddelde van de ruwe waarden."""
    totaal = 0
    for ronde in range(aantal):
        totaal = totaal + pin0.read_analog()
        sleep(10)
    return totaal / aantal


def spreiding(lijst):
    """Het grootste getal min het kleinste getal."""
    return max(lijst) - min(lijst)


for aantal in [1, 4, 16]:
    uitkomsten = []
    for keer in range(20):
        uitkomsten.append(meet_gemiddeld(aantal))
    print(aantal, "meting(en) per uitkomst: spreiding", round(spreiding(uitkomsten), 1))
