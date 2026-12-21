# Data

`build_events.py` writes the programme used by the website and the app. For now it is a **sample** programme: each venue gets a few typical productions on fixed weekdays, with typical public price ranges in CHF, from 20 December 2026 to 31 March 2027.

Row format (same as classicard München): date, time, title, details, stage, genre, venue page, venue id, public low CHF, public high CHF, price source (`x` = sample).

Next step: collect real listings and prices from each venue's programme, as was done for Munich, and write them in the same format.
