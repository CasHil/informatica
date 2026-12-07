"""De wereld voor les M2.8: een knipperlamp, een trage sensor, een pomp en een knop.

Hoort bij sim_microbit.py (de nagebootste micro:bit van les M1.1). Zet beide bestanden in dezelfde
map als je programma. Het programma koppelt de wereld zo:

    import sim_microbit as sim
    from taken_wereld import Taken
    sim.zet_wereld(Taken())

Na 7000 ms nagebootste tijd stopt het programma en komt er een rapport:
hoe regelmatig de lamp knipperde en of de noodstop op tijd kwam.

De wereld:
  - pixel (0, 0) van het scherm is de knipperlamp;
  - pin0 is een sensor; een meting kost 20 ms (een trage sensor);
  - pin1 is de pomp: 1 is aan, 0 is uit. Noodstop betekent pin1.write_digital(0);
  - knop A wordt ingedrukt op vaste momenten (zie DRUKKEN).
"""
import atexit

import sim_microbit as sim

EINDE = 7000                 # ms; daarna stopt het programma
NOODSTOP_BINNEN = 100        # ms; de noodstop moet zo snel reageren
METING_DUUR = 20             # ms; hoe lang een meting met pin0 duurt
DRUKKEN = [(2203, 3200), (4105, 4200), (5207, 6400)]   # (begin, eind) van knop A in ms


class Taken:
    def __init__(self):
        self.metingen = []       # tijdstippen waarop een meting klaar was
        self.noodstops = []      # tijdstippen waarop pin1 op 0 werd gezet
        sim.stop_na = EINDE
        sim.stil = True
        sim.button_a.script(DRUKKEN)
        atexit.register(self.rapport)

    # De drie dingen die sim_microbit van een wereld vraagt.
    def stap(self, ms):
        pass

    def analoog(self, pin):
        sim.werk(METING_DUUR)            # de trage sensor: de meting kost tijd
        self.metingen.append(sim.nu)
        return 512

    def digitaal_schrijf(self, pin, waarde):
        if pin == 1 and waarde == 0:
            self.noodstops.append(sim.nu)

    def knipperlamp(self):
        """De tijdstippen waarop pixel (0, 0) van stand veranderde."""
        wissels, stand = [], 0
        for tijd, onderdeel, tekst in sim.logboek:
            if onderdeel == "pixel(0,0)" and int(tekst) != stand:
                stand = int(tekst)
                wissels.append(tijd)
        return wissels

    def rapport(self):
        wissels = [t for t in self.knipperlamp() if t < EINDE]
        print()
        print(f"--- rapport na {min(sim.nu, EINDE)} ms ---")
        if len(wissels) > 1:
            gaten = [b - a for a, b in zip(wissels, wissels[1:])]
            print(f"knipperlamp: {len(wissels)} keer omgewisseld, "
                  f"tijd ertussen {min(gaten)} tot {max(gaten)} ms")
        else:
            print(f"knipperlamp: {len(wissels)} keer omgewisseld")
        print(f"metingen: {len([t for t in self.metingen if t < EINDE])} keer klaar")
        for begin, eind in DRUKKEN:
            stops = [t for t in self.noodstops if begin <= t < eind]
            if not stops:
                print(f"knop {begin} tot {eind} ms: GEMIST")
            else:
                reactie = stops[0] - begin
                oordeel = "op tijd" if reactie <= NOODSTOP_BINNEN else "TE LAAT"
                print(f"knop {begin} tot {eind} ms: gezien na {reactie} ms ({oordeel})")
