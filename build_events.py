"""Build the SAMPLE Zurich programme for the website and the app.

These are not real listings. Each venue gets a few typical productions on fixed
weekdays, so the designs can be tried with believable data. Replace this with
real venue listings (as done for Munich) before launch.

Writes website/events.json, website/events.js and app/assets/events.json.
Each row: date, time, title, details, stage, genre, url, venue, public low, public high, price source.

Run from the repository root:  python3 data/build_events.py
"""
import datetime as dt
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
FROM = dt.date(2026, 12, 20)
TO = dt.date(2027, 3, 31)

# venue, title, details, stage, genre, public low CHF, public high CHF, weekdays (Mon=0), time, venue page
REP = [
    ("opz", "La traviata", "Verdi", "Hauptbühne", "Opera", 45, 270, [1, 4, 6], "19:00", "https://www.opernhaus.ch/"),
    ("opz", "Die Zauberflöte", "Mozart", "Hauptbühne", "Opera", 40, 230, [2, 5], "19:00", "https://www.opernhaus.ch/"),
    ("opz", "Nussknacker und Mausekönig", "Ballett Zürich", "Hauptbühne", "Ballet", 35, 190, [3, 6], "14:00", "https://www.opernhaus.ch/"),
    ("opz", "Romeo und Julia", "Ballett Zürich", "Hauptbühne", "Ballet", 35, 190, [0], "19:30", "https://www.opernhaus.ch/"),
    ("tho", "Beethoven 9", "Tonhalle-Orchester Zürich", "Grosser Saal", "Concert", 30, 125, [2, 3], "19:30", "https://www.tonhalle-orchester.ch/"),
    ("tho", "Mahler 5", "Tonhalle-Orchester Zürich", "Grosser Saal", "Concert", 30, 125, [4], "19:30", "https://www.tonhalle-orchester.ch/"),
    ("tho", "Orgel am Mittag", "Lunchtime organ recital", "Grosser Saal", "Concert", 0, 0, [1], "12:15", "https://www.tonhalle-orchester.ch/"),
    ("zko", "Vivaldi: Die vier Jahreszeiten", "Zürcher Kammerorchester", "ZKO-Haus", "Concert", 25, 95, [5], "19:30", "https://www.zko.ch/"),
    ("sph", "Faust", "Goethe", "Pfauen", "Theatre", 25, 95, [1, 3, 5], "19:30", "https://www.schauspielhaus.ch/"),
    ("sbu", "Die Physiker", "Dürrenmatt", "Schiffbau-Halle", "Theatre", 25, 80, [2, 4], "20:00", "https://www.schauspielhaus.ch/"),
    ("nmk", "Neues Stück", "Ensemble Neumarkt", "Bühne", "Theatre", 20, 50, [3, 4, 5], "20:00", "https://www.theaterneumarkt.ch/"),
    ("ber", "Boeing Boeing", "Comedy", "Bernhard Theater", "Theatre", 30, 75, [2, 4, 5], "20:00", "https://www.bernhard-theater.ch/"),
    ("hec", "Kabarett-Abend", "Swiss cabaret", "Theater am Hechtplatz", "Theatre", 35, 60, [1, 3], "20:00", "https://www.theaterhechtplatz.ch/"),
    ("ges", "Tanzabend", "Contemporary dance", "Halle", "Ballet", 15, 35, [4, 5], "20:00", "https://gessnerallee.ch/"),
    ("rig", "Chansons am Berg", "Music theatre", "Theater Rigiblick", "Musical", 35, 65, [6, 3], "19:00", "https://www.theater-rigiblick.ch/"),
    ("t11", "Cabaret", "Touring musical", "Theater 11", "Musical", 50, 160, [2, 3, 4, 5, 6], "19:30", "https://www.theater11.ch/"),
]
CLOSED = {dt.date(2026, 12, 24)}

rows = []
d, i = FROM, 0
while d <= TO:
    if d not in CLOSED:
        for j, r in enumerate(REP):
            if d.weekday() in r[7] and (i + j) % 5 != 4:
                rows.append([d.isoformat(), r[8], r[1], r[2], r[3], r[4], r[9], r[0], r[5], r[6], "x"])
    d += dt.timedelta(days=1)
    i += 1
rows.sort(key=lambda x: (x[0], x[1], x[2]))

text = "[\n" + ",\n".join(json.dumps(r, ensure_ascii=False) for r in rows) + "\n]\n"
(ROOT / "website/events.json").write_text(text, encoding="utf-8")
(ROOT / "website/events.js").write_text("window.EVENTS=" + text, encoding="utf-8")
(ROOT / "app/assets/events.json").write_text(text, encoding="utf-8")
print(len(rows), "sample performances,", FROM, "to", TO)
