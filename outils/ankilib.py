"""Constructeur de paquets Anki (.apkg) au style « EDN bleu », sans dépendance externe."""
import sqlite3, json, time, zipfile, hashlib, os, re

CSS = """
.card { font-family: Arial, Helvetica, sans-serif; font-size: 19px; line-height: 1.45;
  color: #12263f; background: #eef4fc; text-align: left; padding: 14px; }
.wrap { max-width: 760px; margin: 0 auto; background: #ffffff; border: 2px solid #2f6fd1;
  border-radius: 12px; padding: 18px 20px; box-shadow: 0 2px 8px rgba(31,56,100,.12); }
.top { display:flex; justify-content:space-between; gap:8px; font-size: 13px; color:#2f6fd1;
  font-weight:bold; margin-bottom:10px; text-transform: uppercase; letter-spacing:.04em; }
.rang { background:#2f6fd1; color:#fff; border-radius:6px; padding:1px 8px; white-space:nowrap; }
.q { font-weight: bold; color:#1f3864; margin-bottom:6px; }
hr#answer { border: none; border-top: 2px dashed #9dbbe8; margin: 16px 0; }
.src { margin-top: 14px; font-size: 12px; color: #6b7a90; }
.extra { margin-top: 12px; background:#e3edfb; border-left:4px solid #2f6fd1; padding:8px 12px; border-radius:6px; font-size:16px; }
.maj { margin-top: 12px; background:#fff4e0; border-left:4px solid #e08a00; padding:8px 12px; border-radius:6px; font-size:15px; }
.cloze { font-weight: bold; color: #ffffff; background:#2f6fd1; border-radius:5px; padding:0 5px; }
table { border-collapse: collapse; width: 100%; font-size: 16px; margin-top: 6px; }
th { background:#1f3864; color:#fff; padding:6px 8px; text-align:left; }
td { border:1px solid #b9cdea; padding:6px 8px; vertical-align: top; }
tr:nth-child(even) td { background:#f3f7fd; }
ul, ol { margin: 6px 0; padding-left: 22px; }
.nightMode .card, .night_mode .card { background:#0f1b2d; color:#e6eefb; }
.nightMode .wrap, .night_mode .wrap { background:#16263f; border-color:#5b93e6; }
.nightMode .q, .night_mode .q { color:#e6eefb; }
.nightMode td, .night_mode td { border-color:#35507a; }
.nightMode tr:nth-child(even) td, .night_mode tr:nth-child(even) td { background:#1c2f4d; }
.nightMode .extra, .night_mode .extra { background:#1c2f4d; }
.nightMode .maj, .night_mode .maj { background:#3a2c12; }
"""

MID_B = 1791480000101   # nouveaux modèles (en-tête variable)
MID_C = 1791480000102
HEAD = '<div class="top"><span>{{Item}}</span><span class="rang">Rang {{Rang}}</span></div>'
EXTRA = '{{#Extra}}<div class="extra">{{Extra}}</div>{{/Extra}}{{#MAJ}}<div class="maj">{{MAJ}}</div>{{/MAJ}}'

def _model(mid, name, typ, fields, q, a):
    return {"id": mid, "name": name, "type": typ, "mod": int(time.time()), "usn": -1, "sortf": 0, "did": None,
        "tmpls": [{"name": "Carte", "ord": 0, "qfmt": q, "afmt": a, "did": None, "bqfmt": "", "bafmt": ""}],
        "flds": [{"name": n, "ord": i, "sticky": False, "rtl": False, "font": "Arial", "size": 20, "media": []} for i, n in enumerate(fields)],
        "css": CSS, "latexPre": "\\documentclass[12pt]{article}\n\\begin{document}\n", "latexPost": "\\end{document}",
        "latexsvg": False, "req": [[0, "any", [0]]], "tags": [], "vers": []}

BASIC = _model(MID_B, "EDN Bleu v2 · Question-Réponse", 0, ["Question", "Réponse", "Extra", "MAJ", "Item", "Rang", "Source"],
    '<div class="wrap">' + HEAD + '<div class="q">{{Question}}</div></div>',
    '<div class="wrap">' + HEAD + '<div class="q">{{Question}}</div><hr id="answer"><div>{{Réponse}}</div>' + EXTRA + '<div class="src">{{Source}}</div></div>')
CLOZE = _model(MID_C, "EDN Bleu v2 · Texte à trous", 1, ["Texte", "Extra", "MAJ", "Item", "Rang", "Source"],
    '<div class="wrap">' + HEAD + '<div>{{cloze:Texte}}</div></div>',
    '<div class="wrap">' + HEAD + '<div>{{cloze:Texte}}</div>' + EXTRA + '<div class="src">{{Source}}</div></div>')


class Deck:
    def __init__(self, deck_id, name, item_label, source, tag):
        self.id, self.name, self.item, self.source, self.tag = deck_id, name, item_label, source, tag
        self.notes = []

    def _src(self, page):
        return f"{self.source}, p. {page} du PDF" if page else self.source

    def C(self, text, rang, page, extra="", maj="", tags=()):
        self.notes.append(("C", [text, extra, maj, self.item, rang, self._src(page)], ["texte_a_trous", *tags]))

    def T(self, title, headers, rows, rang, page, extra="", maj=""):
        h = "".join(f"<th>{x}</th>" for x in headers)
        b = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
        txt = f"<div class='q'>{title}</div><table><tr>{h}</tr>{b}</table>"
        self.notes.append(("C", [txt, extra, maj, self.item, rang, self._src(page)], ["tableau"]))

    def B(self, q, r, rang, page, extra="", maj=""):
        self.notes.append(("B", [q, r, extra, maj, self.item, rang, self._src(page)], ["question"]))


def build(out_path, decks, workdir="apkg_tmp"):
    now = int(time.time())
    os.makedirs(workdir, exist_ok=True)
    db = os.path.join(workdir, "collection.anki2")
    if os.path.exists(db):
        os.remove(db)
    con = sqlite3.connect(db); cur = con.cursor()
    cur.executescript("""
    CREATE TABLE col (id integer primary key, crt integer not null, mod integer not null, scm integer not null, ver integer not null, dty integer not null, usn integer not null, ls integer not null, conf text not null, models text not null, decks text not null, dconf text not null, tags text not null);
    CREATE TABLE notes (id integer primary key, guid text not null, mid integer not null, mod integer not null, usn integer not null, tags text not null, flds text not null, sfld integer not null, csum integer not null, flags integer not null, data text not null);
    CREATE TABLE cards (id integer primary key, nid integer not null, did integer not null, ord integer not null, mod integer not null, usn integer not null, type integer not null, queue integer not null, due integer not null, ivl integer not null, factor integer not null, reps integer not null, lapses integer not null, left integer not null, odue integer not null, odid integer not null, flags integer not null, data text not null);
    CREATE TABLE revlog (id integer primary key, cid integer not null, usn integer not null, ease integer not null, ivl integer not null, lastIvl integer not null, factor real not null, time integer not null, type integer not null);
    CREATE TABLE graves (usn integer not null, oid integer not null, type integer not null);
    CREATE INDEX ix_notes_usn on notes (usn); CREATE INDEX ix_cards_usn on cards (usn); CREATE INDEX ix_revlog_usn on revlog (usn);
    CREATE INDEX ix_cards_nid on cards (nid); CREATE INDEX ix_cards_sched on cards (did, queue, due); CREATE INDEX ix_revlog_cid on revlog (cid); CREATE INDEX ix_notes_csum on notes (csum);
    """)
    def dk(i, name, desc=""):
        return {"id": i, "name": name, "desc": desc, "mod": now, "usn": -1, "collapsed": False, "browserCollapsed": False,
                "newToday": [0, 0], "revToday": [0, 0], "lrnToday": [0, 0], "timeToday": [0, 0], "dyn": 0, "extendNew": 10, "extendRev": 50, "conf": 1}
    alld = {"1": dk(1, "Default")}
    for d in decks:
        alld[str(d.id)] = dk(d.id, d.name, f"{d.item} · {d.source}")
    dconf = {"1": {"id": 1, "name": "Default", "mod": 0, "usn": 0, "maxTaken": 60, "autoplay": True, "timer": 0, "replayq": True, "dyn": False,
        "new": {"bury": True, "delays": [1, 10], "initialFactor": 2500, "ints": [1, 4, 7], "order": 1, "perDay": 20, "separate": True},
        "lapse": {"delays": [10], "leechAction": 0, "leechFails": 8, "minInt": 1, "mult": 0},
        "rev": {"bury": True, "ease4": 1.3, "fuzz": 0.05, "ivlFct": 1, "maxIvl": 36500, "minSpace": 1, "perDay": 100}}}
    conf = {"activeDecks": [1], "curDeck": 1, "newSpread": 0, "collapseTime": 1200, "timeLim": 0, "estTimes": True, "dueCounts": True,
            "curModel": None, "nextPos": 1, "sortType": "noteFld", "sortBackwards": False, "addToCur": True}
    cur.execute("INSERT INTO col VALUES (1,?,?,?,11,0,0,0,?,?,?,?,?)", (now - now % 86400, now * 1000, now * 1000, json.dumps(conf),
                json.dumps({str(MID_B): BASIC, str(MID_C): CLOZE}), json.dumps(alld), json.dumps(dconf), "{}"))
    strip = lambda s: re.sub(r"<[^>]+>", "", s)
    nid = now * 1000; cid = now * 1000 + 500000; pos = 0; stats = {}
    for d in decks:
        nn = nc = 0
        for kind, flds, tags in d.notes:
            nid += 1; pos += 1; nn += 1
            rang = flds[-2]
            alltags = [d.tag, *tags, "rang" + rang.replace("/", "")] + (["maj_2026"] if flds[-4 if kind == "C" else -4] else [])
            guid = hashlib.sha1((d.tag + "|" + flds[0]).encode()).hexdigest()[:10]
            sfld = strip(flds[0])
            csum = int(hashlib.sha1(sfld.encode()).hexdigest()[:8], 16)
            cur.execute("INSERT INTO notes VALUES (?,?,?,?,?,?,?,?,?,?,?)", (nid, guid, MID_B if kind == "B" else MID_C, now, -1,
                        " " + " ".join(alltags) + " ", "\x1f".join(flds), sfld, csum, 0, ""))
            ords = [0] if kind == "B" else sorted({int(n) - 1 for n in re.findall(r"\{\{c(\d+)::", flds[0])})
            if kind == "C" and not ords:
                raise ValueError("note à trous sans trou : " + flds[0][:80])
            for o in ords:
                cid += 1; nc += 1
                cur.execute("INSERT INTO cards VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
                            (cid, nid, d.id, o, now, -1, 0, 0, pos, 0, 0, 0, 0, 0, 0, 0, 0, ""))
        stats[d.name] = (nn, nc)
    con.commit(); con.close()
    with open(os.path.join(workdir, "media"), "w") as f:
        f.write("{}")
    if os.path.exists(out_path):
        os.remove(out_path)
    with zipfile.ZipFile(out_path, "w", zipfile.ZIP_DEFLATED) as z:
        z.write(db, "collection.anki2"); z.write(os.path.join(workdir, "media"), "media")
    return stats
