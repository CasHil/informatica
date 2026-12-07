# sjabloon_plantenbak.py: het geraamte van jullie besturing. Zet sim_microbit.py en scenarios.py
# (uit de map van M2.4) in dezelfde map. Vul de ... in en de plekken met TODO.
SCENARIO = 0          # 0: de oefenronde. 2: de storing (de sensor valt uit)
try:
    from microbit import *
except ImportError:
    from sim_microbit import *
    import sim_microbit as sim
    import scenarios
    sim.zet_wereld(scenarios.wereld("plantenbak", SCENARIO))

# instellingen: vul in met wat jullie in M2.4 vonden
PER_PROCENT = ...     # ijking: sensorwaarde per procent vocht
ONDER = ...           # onder dit vocht gaat de pomp aan
BOVEN = ...           # boven dit vocht gaat hij uit
RONDE = ...           # ms tussen twee blikken (uit de som van M2.4, stap 2c)

# de besturing: volg het toestandsdiagram van M2.4
toestand = "uit"
while True:
    vocht = pin0.read_analog() / PER_PROCENT
    # TODO: de overgangen van het diagram, met if en elif en de toestand als variabele
    # TODO: de actie van de toestand: pin1.write_digital(...) met 1 of 0
    sleep(RONDE)
