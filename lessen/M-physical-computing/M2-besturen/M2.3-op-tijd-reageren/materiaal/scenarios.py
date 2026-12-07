"""De werelden (slagboom, kamer, plantenbak) en de proefopstellingen voor M2.3 tot en met M2.6.

Dit bestand hoort bij sim_microbit.py (de nagebootste micro:bit van thema M).
Zet beide in dezelfde map als je programma. Alles hieronder bestaat alleen op de computer.

Een wereld koppel je zo aan de nagebootste micro:bit:

    import sim_microbit as sim
    import scenarios
    sim.zet_wereld(scenarios.Slagboom((6100, 18100)))
    sim.stop_na = 40_000

Voor het practicum (M2.4 tot en met M2.6) is er een kant-en-klare proefopstelling:

    SCENARIO = 0
    try:
        from microbit import *
    except ImportError:
        from sim_microbit import *
        import sim_microbit as sim
        import scenarios
        sim.zet_wereld(scenarios.wereld("kamer", SCENARIO))

Dat zet de wereld klaar, laat de simulatie na de juiste tijd stoppen en print aan het eind
de samenvatting en daaronder per eis of die goed of fout is.

proces:    "kamer", "plantenbak" of "slagboom"
scenario:  0 de oefenronde, 1 een andere dag (de verstoring), 2 een storing
"""

import atexit
import random

import sim_microbit as sim

STAP = 10   # de wereld rekent in stappen van 10 ms (zo stapt ook sim_microbit.sleep)


def toon_rapport(w):
    """Print aan het eind van de simulatie de samenvatting van wereld w."""
    print("--- einde na", sim.nu, "ms ---")
    for sleutel, waarde in w.rapport().items():
        print(f"{sleutel}: {waarde}")


def rapport_bij_einde(w):
    """Laat het rapport van w automatisch printen als het programma stopt."""
    atexit.register(toon_rapport, w)


class _Wereld:
    """Gemeenschappelijk: ruis op de sensor met een vaste startwaarde."""

    def __init__(self, ruis=0, zaad=1):
        self.ruis = ruis
        self._toeval = random.Random(zaad)

    def _ruis(self):
        return self._toeval.uniform(-self.ruis, self.ruis) if self.ruis else 0


class Kamer(_Wereld):
    """Een kamer met een verwarming op pin1. De sensor op pin0 geeft 20 per graad.

    Per seconde: verwarming aan geeft +0,15 graden, en de kamer verliest
    0,01 keer het verschil met buiten (10 graden).
    Met ruis=5 schommelt de meting 5 eenheden (0,25 graad) naar boven of beneden.
    """

    def __init__(self, begin=18.0, buiten=10.0, ruis=0, zaad=1, defect_na=None):
        super().__init__(ruis, zaad)
        self.temperatuur = begin
        self.buiten = buiten
        self.aan = 0
        self.schakelingen = 0
        self.defect_na = defect_na  # vanaf dit tijdstip (ms) geeft de sensor 0: kabel los
        self.aan_na_defect = 0.0
        self.verloop = []          # (ms, temperatuur) per stap

    def stap(self, ms):
        winst = 0.15 if self.aan else 0.0
        verlies = 0.01 * (self.temperatuur - self.buiten)
        self.temperatuur += (winst - verlies) * ms / 1000
        self.verloop.append((sim.nu, self.temperatuur))
        if self.aan and self.defect_na is not None and sim.nu >= self.defect_na:
            self.aan_na_defect += ms / 1000

    def analoog(self, pin):
        if self.defect_na is not None and sim.nu >= self.defect_na:
            return 0
        return max(0, min(1023, self.temperatuur * 20 + self._ruis()))

    def digitaal_lees(self, pin):
        return 0

    def digitaal_schrijf(self, pin, waarde):
        if pin == 1:
            if waarde != self.aan:
                self.schakelingen += 1
            self.aan = waarde

    def seconden_buiten(self, doel=20.0, marge=1.0, vanaf=0):
        """Hoeveel seconden de temperatuur na `vanaf` (ms) meer dan `marge` van `doel` af zat."""
        return sum(1 for ms, t in self.verloop if ms >= vanaf and abs(t - doel) > marge) * STAP / 1000

    def rapport(self, doel=20.0, marge=1.0, vanaf=0):
        """vanaf: tel de seconden buiten de marge pas vanaf dit tijdstip (ms)."""
        temps = [t for _, t in self.verloop] or [self.temperatuur]
        buiten = self.seconden_buiten(doel, marge, vanaf)
        uit = {
            "laagste temperatuur": round(min(temps), 2),
            "hoogste temperatuur": round(max(temps), 2),
            "eindtemperatuur": round(self.temperatuur, 2),
            f"seconden buiten {doel - marge:g} tot {doel + marge:g} graden": round(buiten, 1),
            "keer verwarming omgeschakeld": self.schakelingen,
        }
        if self.defect_na is not None:
            uit["seconden verwarming aan na sensorfout"] = round(self.aan_na_defect, 1)
        return uit


class Plantenbak(_Wereld):
    """Een plantenbak met een pomp op pin1. De sensor op pin0 geeft 10 per procent vocht.

    Per seconde: de aarde droogt 0,3 procent, de pomp geeft 2 procent erbij.
    """

    def __init__(self, begin=40.0, ruis=0, zaad=1, droging=0.3, defect_na=None):
        super().__init__(ruis, zaad)
        self.vocht = begin
        self.droging = droging     # procent per seconde (warm weer: 0,6)
        self.aan = 0
        self.water_gepompt = 0.0   # in seconden pompen
        self.schakelingen = 0
        self.beurt = 0.0           # hoe lang de pomp nu al aan staat
        self.langste_beurt = 0.0
        self.defect_na = defect_na  # vanaf dit tijdstip (ms) geeft de sensor 0: kabel los
        self.aan_na_defect = 0.0
        self.verloop = []

    def stap(self, ms):
        self.vocht += ((2.0 if self.aan else 0.0) - self.droging) * ms / 1000
        self.vocht = max(0.0, min(100.0, self.vocht))
        if self.aan:
            self.water_gepompt += ms / 1000
            self.beurt += ms / 1000
            self.langste_beurt = max(self.langste_beurt, self.beurt)
            if self.defect_na is not None and sim.nu >= self.defect_na:
                self.aan_na_defect += ms / 1000
        else:
            self.beurt = 0.0
        self.verloop.append((sim.nu, self.vocht))

    def analoog(self, pin):
        if self.defect_na is not None and sim.nu >= self.defect_na:
            return 0
        return max(0, min(1023, self.vocht * 10 + self._ruis()))

    def digitaal_lees(self, pin):
        return 0

    def digitaal_schrijf(self, pin, waarde):
        if pin == 1:
            if waarde != self.aan:
                self.schakelingen += 1
            self.aan = waarde

    def seconden_buiten(self, laag=30.0, hoog=60.0, vanaf=0):
        """Hoeveel seconden het vocht na `vanaf` (ms) onder `laag` of boven `hoog` zat."""
        return sum(1 for ms, v in self.verloop if ms >= vanaf and not laag <= v <= hoog) * STAP / 1000

    def rapport(self, laag=30.0, hoog=60.0, vanaf=0):
        """vanaf: tel de seconden buiten de grenzen pas vanaf dit tijdstip (ms)."""
        alle = [v for _, v in self.verloop] or [self.vocht]
        waarden = [v for ms, v in self.verloop if ms >= vanaf] or alle
        uit = {
            "laagste vocht": round(min(alle), 1),
            "hoogste vocht": round(max(alle), 1),
            "eindvocht": round(self.vocht, 1),
            f"seconden onder {laag:g} procent": round(sum(1 for v in waarden if v < laag) * STAP / 1000, 1),
            f"seconden boven {hoog:g} procent": round(sum(1 for v in waarden if v > hoog) * STAP / 1000, 1),
            "seconden gepompt": round(self.water_gepompt, 1),
            "langste pompbeurt (s)": round(self.langste_beurt, 1),
            "keer pomp omgeschakeld": self.schakelingen,
        }
        if self.defect_na is not None:
            uit["seconden pomp aan na sensorfout"] = round(self.aan_na_defect, 1)
        return uit


class Slagboom(_Wereld):
    """Een slagboom op pin1 (1 = open, 0 = dicht). Pin0 leest 1 als er een auto voor de boom staat.

    Auto's komen aan op de tijden in `aankomst` (ms). Een auto wacht tot de boom
    open is (90 graden, de boom draait 45 graden per seconde), rijdt dan in 3 seconden
    door en verdwijnt. Rijdt de auto door terwijl de boom nog niet helemaal open
    of al aan het sluiten is, dan telt dat als botsing.
    """

    def __init__(self, aankomst=(2000, 9000, 9500)):
        super().__init__(0, 1)
        self.aankomst = list(aankomst)
        self.hoek = 0.0
        self.bevel = 0
        self.wachtrij = []          # aankomsttijden van wachtende auto's
        self.doorrijdend = 0.0      # resterende ms dat de voorste auto de lichtsluis blokkeert
        self.nu = 0
        self.klaar = 0
        self.botsingen = 0
        self.wachttijden = []       # per auto: ms tussen aankomst en wegrijden

    @property
    def wachtend(self):
        return len(self.wachtrij)

    def stap(self, ms):
        self.nu += ms
        doel = 90.0 if self.bevel else 0.0
        beweeg = 45.0 * ms / 1000
        if self.hoek < doel:
            self.hoek = min(doel, self.hoek + beweeg)
        elif self.hoek > doel:
            self.hoek = max(doel, self.hoek - beweeg)
        while self.aankomst and self.aankomst[0] <= self.nu:
            self.wachtrij.append(self.aankomst.pop(0))
        if self.doorrijdend > 0:
            if self.hoek < 90.0:
                self.botsingen += 1
                self.doorrijdend = 0.0
            else:
                self.doorrijdend -= ms
                if self.doorrijdend <= 0:
                    self.klaar += 1
        elif self.wachtrij and self.hoek >= 90.0:
            aangekomen = self.wachtrij.pop(0)
            self.wachttijden.append(self.nu - aangekomen)
            self.doorrijdend = 3000.0

    def analoog(self, pin):
        return 0

    def digitaal_lees(self, pin):
        return 1 if (self.wachtrij or self.doorrijdend > 0) else 0

    def digitaal_schrijf(self, pin, waarde):
        if pin == 1:
            self.bevel = waarde

    def rapport(self):
        return {
            "auto's doorgereden": self.klaar,
            "botsingen": self.botsingen,
            "langste wachttijd (ms)": max(self.wachttijden) if self.wachttijden else 0,
            "nog wachtend": len(self.wachtrij),
        }


# ---------------------------------------------------------------- de proefopstellingen
# De eisen per proces staan hieronder. Elke eis is (code, omschrijving, uitkomst, grens):
# goed als de uitkomst ten hoogste de grens is.

KAMER = {
    0: dict(maak=lambda: Kamer(18, 10, ruis=8), stop=300_000, vanaf=60_000),
    1: dict(maak=lambda: Kamer(15, 6, ruis=10), stop=300_000, vanaf=180_000),
    2: dict(maak=lambda: Kamer(18, 10, ruis=8, defect_na=150_000), stop=300_000, vanaf=0),
}
BAK = {
    0: dict(maak=lambda: Plantenbak(40, ruis=20), stop=600_000, vanaf=60_000),
    1: dict(maak=lambda: Plantenbak(45, ruis=20, droging=0.6), stop=600_000, vanaf=60_000),
    2: dict(maak=lambda: Plantenbak(40, ruis=20, defect_na=300_000), stop=600_000, vanaf=0),
}
SLAGBOOM = {
    0: dict(maak=lambda: Slagboom((3000, 12000, 21500)), stop=40_000, autos=3),
    1: dict(maak=lambda: Slagboom((2600, 8400, 14900, 20300, 28100)), stop=50_000, autos=5),
    2: dict(maak=lambda: Slagboom((3000, 3600, 4200)), stop=40_000, autos=3),
}


def _eisen(proces, nummer, w, vanaf):
    """Geeft een lijst van (code, omschrijving, uitkomst, grens)."""
    if proces == "kamer":
        if nummer == 2:
            return [("K3", "seconden verwarming aan na de sensorfout", w.aan_na_defect, 5)]
        return [
            ("K1", f"seconden buiten 19 tot 21 graden, na {vanaf // 1000} s", w.seconden_buiten(20, 1, vanaf), 2),
            ("K2", "keer verwarming omgeschakeld", w.schakelingen, 40),
        ]
    if proces == "plantenbak":
        if nummer == 2:
            return [("B4", "seconden pomp aan na de sensorfout", w.aan_na_defect, 5)]
        return [
            ("B1", f"seconden buiten 30 tot 60 procent, na {vanaf // 1000} s", w.seconden_buiten(30, 60, vanaf), 2),
            ("B2", "langste pompbeurt in seconden", w.langste_beurt, 12),
            ("B3", "keer pomp omgeschakeld", w.schakelingen, 60),
        ]
    # slagboom: botsingen en wachttijd, en alle auto's door
    eisen = [("S1", "botsingen", w.botsingen, 0)]
    if nummer != 2:
        eisen.append(("S2", "langste wachttijd in ms (deadline 3500)", max(w.wachttijden or [0]), 3500))
    eisen.append(("S3", "auto's die niet doorgereden zijn", SLAGBOOM[nummer]["autos"] - w.klaar, 0))
    return eisen


def toets(proces, nummer, w, vanaf):
    print(f"--- toets: {proces}, scenario {nummer} ---")
    for code, tekst, uitkomst, grens in _eisen(proces, nummer, w, vanaf):
        waarde = round(uitkomst, 1)
        oordeel = "goed" if uitkomst <= grens else "FOUT"
        print(f"{oordeel:5s} {code}  {tekst}: {waarde} (hoogstens {grens})")


def _einde(w, proces, nummer, vanaf):
    toon_rapport(w)
    toets(proces, nummer, w, vanaf)


def wereld(proces, nummer=0):
    """Maak de wereld voor een proces en scenario, zet de stoptijd en laat aan het eind
    het rapport en de toets printen. Geef het resultaat aan sim.zet_wereld().
    Bij kamer en plantenbak print de nabootsing geen regel per schakeling (sim.stil)."""
    tabel = {"kamer": KAMER, "plantenbak": BAK, "slagboom": SLAGBOOM}[proces]
    instelling = tabel[nummer]
    w = instelling["maak"]()
    sim.stop_na = instelling["stop"]
    if proces != "slagboom":
        sim.stil = True
    atexit.register(_einde, w, proces, nummer, instelling.get("vanaf", 0))
    return w
