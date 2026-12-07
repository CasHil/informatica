"""Een nagebootste kamer met een verwarming, voor les M2.2 (zonder micro:bit).

Hoort bij sim_microbit.py (zet beide bestanden in dezelfde map).

  * De temperatuursensor zit op pin0 en geeft een ruwe waarde: ruw = 140 + 3,2 keer de temperatuur
    (dezelfde sensor als in les M1.4; omrekenen: graden = (ruw - 140) * 40 / 128).
  * De verwarming zit op pin1: write_digital(1) is vol vermogen, write_digital(0) is uit,
    write_analog(0 tot 1023) is een deel van het vol vermogen.
  * Tijd: elke 1000 ms in het programma is 1 minuut in de kamer. sleep(1000) is dus een minuut.
  * Elke minuut warmt de verwarming op wat hij nu geeft, en koelt de kamer af naar buiten.
    De verwarming reageert traag: het echte vermogen komt maar voor een tiende dichter bij wat je vraagt.
"""


class Kamer:
    def __init__(self, buiten=10.0, start=15.0):
        self.buiten = buiten
        self.temperatuur = start
        self.bevel = 0.0         # het vermogen dat het programma vraagt, 0 tot 100
        self.echt = 0.0          # het vermogen dat de verwarming nu echt levert
        self.reeks = []          # per minuut: (minuut, temperatuur, bevel)
        self._ms = 0

    def stap(self, ms):
        self._ms += ms
        while self._ms >= 1000:
            self._ms -= 1000
            self.echt += 0.1 * (self.bevel - self.echt)
            self.temperatuur += 0.01 * self.echt - 0.03 * (self.temperatuur - self.buiten)
            self.reeks.append((len(self.reeks) + 1, self.temperatuur, self.bevel))

    def analoog(self, pin):
        return 140 + 3.2 * self.temperatuur

    def digitaal_lees(self, pin):
        return 0

    def digitaal_schrijf(self, pin, waarde):
        if pin == 1:
            self.bevel = 100.0 if waarde else 0.0

    def analoog_schrijf(self, pin, waarde):
        if pin == 1:
            self.bevel = 100.0 * waarde / 1023

    def samenvatting(self):
        """Print wat er in de kamer gebeurde: elke 5 minuten een regel, daarna de kerngetallen."""
        print("minuut  temperatuur  verwarming")
        for minuut, t, bevel in self.reeks:
            if minuut % 5 == 0:
                print(f"{minuut:6d}  {t:11.1f}  {bevel:9.0f}%")
        temperaturen = [t for _, t, _ in self.reeks]
        if not temperaturen:
            return
        omschakelingen = sum(
            1 for i in range(1, len(self.reeks)) if (self.reeks[i][2] == 0) != (self.reeks[i - 1][2] == 0)
        )
        print(f"hoogste temperatuur: {max(temperaturen):.1f}")
        print(f"laagste na minuut 20: {min(temperaturen[20:]):.1f}")
        print(f"na {len(temperaturen)} minuten: {temperaturen[-1]:.1f}")
        print(f"verwarming aan of uit gezet: {omschakelingen} keer")
