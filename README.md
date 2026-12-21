# classicard Zürich

Concept prototype, in English and German, for an under-30 culture card in Zurich: opera, ballet, concerts, theatre and musicals at one flat youth price, modelled on Berlin's ClassicCard and on our classicard München prototype.

| Folder | What it is |
| --- | --- |
| `website/` | The website, light lake-blue design. Double-click `website/index.html` to open it in a browser, no build step. |
| `app/` | The iPhone and Android app (Expo, React Native, TypeScript), dark "Tonight" design. See `app/README.md`. |
| `app-preview/` | The same app built for a web browser. Double-click `app-preview/index.html` to try it, no install needed. |
| `data/` | `build_events.py` makes the programme for both: `website/events.json`, `website/events.js`, `app/assets/events.json`. |
| `design-options/` | The first round: three website designs and three app designs side by side. |

## Prices (prototype)

- Card: CHF 25 for 12 months, ages 16 to 29.
- Ticket: opera and ballet CHF 15, theatre and musicals CHF 12, concerts CHF 10, or half the top public price if that is lower (at least CHF 5). Free shows stay free. CHF 2 less in the last two hours (app).

## Important

- The programme and public prices are **samples**, not real listings. Replace `data/build_events.py` with real venue listings before showing it as live.
- No venue is a partner, so venues are named without logos.
- The name is close to Berlin's ClassicCard brand. Check trademark rights before launch.
