# ijken.py: reken ruwe waarden van de sensor om naar graden Celsius.
# Draai dit bestand op de micro:bit (met een sensor op pin0) of op je computer.
# Het eerste blok (tot de streep) is gegeven: het kiest tussen de echte micro:bit en de nabootsing.

try:
    from microbit import *
except ImportError:
    from sim_microbit import *
    import sim_microbit as sim
    from sensor_wereld import Temperatuursensor
    sim.zet_wereld(Temperatuursensor(graden=25.0))   # de kamer is 25 graden
    sim.stil = True
    sim.stop_na = 100_000

# ------------------------------------------------------------------------------------

# Twee ijkpunten: de ruwe waarden van de sensor, gemeten in water waarvan je de temperatuur weet.
ijswater = [138, 142, 141, 139, 140, 143, 137, 140]    # water van 0 graden
warm_water = [266, 270, 268, 269, 267, 271, 265, 268]  # water van 40 graden


def gemiddelde(lijst):
    totaal = 0
    for waarde in lijst:
        totaal = totaal + waarde
    return totaal / len(lijst)


RUW_0 = gemiddelde(ijswater)       # ijkpunt 1: de ruwe waarde bij 0 graden
RUW_40 = gemiddelde(warm_water)    # ijkpunt 2: de ruwe waarde bij 40 graden


def graden(ruw):
    """Reken een ruwe waarde om naar graden Celsius."""
    return (ruw - RUW_0) * 40 / (RUW_40 - RUW_0)


def meet_gemiddeld(aantal):
    totaal = 0
    for ronde in range(aantal):
        totaal = totaal + pin0.read_analog()
        sleep(10)
    return totaal / aantal


print("ijkpunten:", RUW_0, "en", RUW_40)
print("ruw 236 is", graden(236), "graden")
print("ruw 172 is", graden(172), "graden")
ruw = meet_gemiddeld(16)
print("de sensor meet ruw", ruw, "dat is", round(graden(ruw), 1), "graden")
