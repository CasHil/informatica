SCENARIO = 0
try:
    from microbit import *
except ImportError:
    from sim_microbit import *
    import sim_microbit as sim
    import scenarios
    sim.zet_wereld(scenarios.wereld("plantenbak", SCENARIO))

PER_PROCENT = 10    # ijking: sensorwaarde per procent vocht
ONDER = 35          # onder dit vocht gaat de pomp aan
BOVEN = 45          # boven dit vocht gaat hij uit
RONDE = 1000        # ms tussen twee blikken

toestand = "uit"
while True:
    vocht = pin0.read_analog() / PER_PROCENT
    if vocht < 3:                        # sensor kapot of losgekomen
        toestand = "fout"
    elif toestand == "uit" and vocht < ONDER:
        toestand = "aan"
    elif toestand == "aan" and vocht > BOVEN:
        toestand = "uit"
    elif toestand == "fout":
        toestand = "uit"
    pin1.write_digital(1 if toestand == "aan" else 0)
    sleep(RONDE)
