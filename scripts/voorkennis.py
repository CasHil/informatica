#!/usr/bin/env python3
"""What a student already knows when a lesson starts, and which words come too early.

Every lesson plan has a `Begrippen` table (`Begrip | Vaste term | In één zin | ...`).
The `Vaste term` is the word students learn in that lesson. Walking the lessons in the
order students meet them (curriculum.md, "Voorgestelde volgorde") gives, per lesson:

- the words it introduces (its own table),
- the words students already know (introduced in an earlier lesson),
- the words its student-facing text uses before the lesson that introduces them.

Student-facing text is the worksheet, the visible slide text (speaker notes, front matter
and code blocks left out) and the texts of `verkennen.json`.

Usage:
  python3 scripts/voorkennis.py B1.3          # the report for one lesson (or a comma list)
  python3 scripts/voorkennis.py --alles       # one line per lesson with a word that comes too early
  python3 scripts/voorkennis.py --json PAD    # the glossary as JSON
  python3 scripts/voorkennis.py --check       # fail on a word that comes too early and is not in voorkennis-basis.json
  python3 scripts/voorkennis.py --basis       # rewrite voorkennis-basis.json (only to accept a word you explained in the lesson)

The base file is a ratchet: the words that came too early on 18 December 2026 and that the
learner pass explained in place. A new one fails `check_lessen.py`: explain it where it is
used and add it to the lesson's Begrippen table, use a word the student knows, or (if you
explained it in one sentence on the slide or worksheet) run --basis.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LESSEN = ROOT / "lessen"

# Kern in the order of curriculum.md "Voorgestelde volgorde"; each keuzethema comes after the kern.
KERN = ["S", "D", "C", "B", "E", "F", "P"]
ALLEDAAGS = {r.strip() for r in (Path(__file__).parent / "alledaags.txt").read_text(encoding="utf-8").splitlines() if r.strip() and not r.startswith("#")}
TABEL = re.compile(r"^\| *Begrip *\| *Vaste term *\|[^\n]*\n\|[^\n]*\n((?:\|[^\n]*\n?)+)", re.M)


def sleutel(code):
    dom = re.match(r"[A-Z]+", code).group(0)
    nums = [int(n) for n in re.findall(r"\d+", code)]
    return dom, nums


def lessen():
    out = {}
    for plan in LESSEN.glob("*/*/*/lesplan.md"):
        code = plan.parent.name.split("-")[0]
        out[code] = plan.parent
    return out


def volgorde(codes):
    kern = sorted((c for c in codes if sleutel(c)[0] in KERN), key=lambda c: (KERN.index(sleutel(c)[0]), sleutel(c)[1]))
    thema = sorted((c for c in codes if sleutel(c)[0] not in KERN), key=lambda c: (sleutel(c)[0], sleutel(c)[1]))
    return kern, thema


def termen_van(map_):
    tekst = (map_ / "lesplan.md").read_text(encoding="utf-8")
    m = TABEL.search(tekst)
    if not m:
        return []
    uit = []
    for rij in m.group(1).strip().splitlines():
        cel = [c.strip() for c in rij.strip().strip("|").split("|")]
        if len(cel) < 3 or not cel[1]:
            continue
        uit.append({"term": cel[1], "begrip": cel[0], "zin": cel[2]})
    return uit


def varianten(term):
    """Lower-case forms to look for: the term, and its abbreviation in brackets."""
    t = re.sub(r"`", "", term).strip()
    vormen = set()
    m = re.match(r"^(.*?)\s*\(([^)]+)\)\s*$", t)
    if m:
        vormen.update([m.group(1).strip(), m.group(2).strip()])
    else:
        vormen.add(t)
    for v in list(vormen):
        for deel in re.split(r"\s*(?:,| en | of )\s*", v):
            if deel and deel != v and len(deel.split()) <= 3:
                vormen.add(deel)
    # Abbreviations and SQL words (NULL, JSON) keep their capitals, so "null" in a sentence isn't `NULL`.
    return {v if v.isupper() else v.lower() for v in vormen if 3 <= len(v) and len(v.split()) <= 3 and v.lower() not in ALLEDAAGS}


def leerling_tekst(map_):
    delen = []
    wb = map_ / "werkblad.md"
    if wb.exists():
        delen.append(wb.read_text(encoding="utf-8"))
    sl = map_ / "slides.md"
    if sl.exists():
        s = sl.read_text(encoding="utf-8")
        s = re.sub(r"<!--.*?-->", " ", s, flags=re.S)
        s = re.sub(r"^---\n.*?\n---\n", "\n", s, flags=re.S | re.M)
        delen.append(s)
    vk = map_ / "verkennen.json"
    if vk.exists():
        def strings(x):
            if isinstance(x, str):
                yield x
            elif isinstance(x, dict):
                for k, v in x.items():
                    if k not in ("component", "slug", "dia"):
                        yield from strings(v)
            elif isinstance(x, list):
                for v in x:
                    yield from strings(v)
        delen.extend(strings(json.loads(vk.read_text(encoding="utf-8"))))
    t = "\n".join(delen)
    t = re.sub(r"```.*?```", " ", t, flags=re.S)
    t = re.sub(r"`[^`\n]*`", " ", t)
    t = re.sub(r"<[^>]+>", " ", t)
    return t


WOORD = re.compile(r"[\w'][\w'-]*")
ACHTER = ("", "en", "s", "'s", "e", "n")


def woordgroepen(tekst):
    """Every run of one to three words, as written and in lower case: a fast index for komt_voor."""
    w = WOORD.findall(tekst)
    groepen = set()
    for n in (1, 2, 3):
        for i in range(len(w) - n + 1):
            g = " ".join(w[i:i + n])
            groepen.add(g)
            groepen.add(g.lower())
    return groepen


def komt_voor(vorm, groepen):
    """A term (or its plural and -e forms) occurs; capitals only match capitals (NULL, not null)."""
    return any(vorm + a in groepen for a in ACHTER)


def bouw():
    mappen = lessen()
    kern, thema = volgorde(mappen)
    eigen = {c: termen_van(mappen[c]) for c in mappen}
    eerst = {}  # variant -> (code, term, zin) of the first lesson that introduces it
    vormen = {c: {v for t in eigen[c] for v in varianten(t["term"])} for c in mappen}
    for c in kern + thema:
        for t in eigen[c]:
            for v in varianten(t["term"]):
                eerst.setdefault(v, (c, t["term"], t["zin"]))
    return mappen, kern, thema, eigen, eerst, vormen


def plaats(code, kern, thema):
    """Lessons a student has had before `code`."""
    if code in kern:
        return kern[: kern.index(code)]
    dom = sleutel(code)[0]
    eigen_dom = [c for c in thema if sleutel(c)[0] == dom]
    return kern + eigen_dom[: eigen_dom.index(code)]


def rapport(code, ctx):
    mappen, kern, thema, eigen, eerst, vormen = ctx
    gekend = set().union(*(vormen[e] for e in plaats(code, kern, thema)))
    nieuw = vormen[code]
    tekst = woordgroepen(leerling_tekst(mappen[code]))
    bekend, te_vroeg = {}, {}
    for v, (bron, term, zin) in eerst.items():
        if v in nieuw or not komt_voor(v, tekst):
            continue
        # Known if any earlier lesson introduces this form, not only the very first one.
        if v in gekend:
            bekend.setdefault(term, bron)
        else:
            te_vroeg.setdefault(term, (bron, zin))
    return eigen[code], bekend, te_vroeg


BASIS = Path(__file__).parent / "voorkennis-basis.json"


def te_vroeg_alles(ctx):
    _, kern, thema, *_ = ctx
    return {c: sorted(rapport(c, ctx)[2]) for c in kern + thema if rapport(c, ctx)[2]}


def controleer():
    """For check_lessen.py: messages for words that come too early and are not in the base file."""
    basis = json.loads(BASIS.read_text(encoding="utf-8"))
    fouten = []
    ctx = bouw()
    for code, termen in te_vroeg_alles(ctx).items():
        for t in termen:
            if t not in basis.get(code, []):
                bron = ctx[4]
                les = next((b[0] for b in bron.values() if b[1] == t), "?")
                fouten.append(f"{code}: '{t}' wordt pas in {les} uitgelegd. Leg het hier uit, of gebruik een woord dat de leerling kent (zie scripts/voorkennis.py)")
    return fouten


def main(args):
    if args[:1] == ["--check"]:
        fouten = controleer()
        print("\n".join(fouten) or "ok: geen nieuwe woorden die te vroeg komen")
        return 1 if fouten else 0
    ctx = bouw()
    if args[:1] == ["--basis"]:
        BASIS.write_text(json.dumps(te_vroeg_alles(ctx), ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"{BASIS.name} bijgewerkt")
        return 0
    mappen, kern, thema, eigen, eerst, _ = ctx
    if args[:1] == ["--json"]:
        uit = []
        for c in kern + thema:
            for t in eigen[c]:
                uit.append({"les": c, **t})
        Path(args[1]).write_text(json.dumps(uit, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{len(uit)} begrippen naar {args[1]}")
        return 0
    if args[:1] == ["--alles"]:
        totaal = 0
        for c in kern + thema:
            _, _, vroeg = rapport(c, ctx)
            if vroeg:
                totaal += len(vroeg)
                print(f"{c}: " + "; ".join(f"{t} ({b})" for t, (b, _) in sorted(vroeg.items())))
        print(f"\n{totaal} woorden voordat de les komt die ze uitlegt")
        return 0
    if not args:
        print(__doc__)
        return 1
    for code in args[0].split(","):
        if code not in mappen:
            print(f"onbekende les: {code}")
            return 1
        nieuw, bekend, vroeg = rapport(code, ctx)
        print(f"# {code}\n\nNieuw in deze les:")
        for t in nieuw:
            print(f"- {t['term']}: {t['zin']}")
        print("\nAl bekend en gebruikt (les waar het werd uitgelegd):")
        print(", ".join(f"{t} ({b})" for t, b in sorted(bekend.items())) or "-")
        print("\nGebruikt voordat het is uitgelegd (leg het hier kort uit, of vermijd het):")
        for t, (b, zin) in sorted(vroeg.items()):
            print(f"- {t}: pas in {b} ({zin})")
        if not vroeg:
            print("-")
        print()
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
