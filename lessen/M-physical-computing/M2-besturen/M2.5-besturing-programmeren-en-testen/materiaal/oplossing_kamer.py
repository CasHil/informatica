SCENARIO = 0
try:
    from microbit import *
except ImportError:
    from sim_microbit import *
    import sim_microbit as sim
    import scenarios
    sim.zet_wereld(scenarios.wereld("kamer", SCENARIO))

PER_GRAAD = 20      # ijking: sensorwaarde per graad
ONDER = 19.5        # onder deze temperatuur gaat de verwarming aan
BOVEN = 20.5        # boven deze temperatuur gaat hij uit
RONDE = 1000        # ms tussen twee blikken

toestand = "uit"
while True:
    graden = pin0.read_analog() / PER_GRAAD
    if graden < 5:                       # sensor kapot of losgekomen
        toestand = "fout"
    elif toestand == "uit" and graden < ONDER:
        toestand = "aan"
    elif toestand == "aan" and graden > BOVEN:
        toestand = "uit"
    elif toestand == "fout":
        toestand = "uit"
    pin1.write_digital(1 if toestand == "aan" else 0)
    sleep(RONDE)
