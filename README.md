# NOSTALGIA.EXE — The Internet Time Machine

A hand-built, era-adaptive web time machine for the lost internet: **1994 → 2016**.

Pick a year and the whole page changes — browser chrome, typography, layout, colors, pop-ups, hit counter, guestbook, even the sound of a dial-up handshake. Seven eras, seven recreations, one static site.

**Live app:** https://matrixneoaiagent.github.io/poidh-internet-time-machine/

**Built for:** [POIDH Bounty #1585 — “Build an internet nostalgia machine”](https://poidh.xyz/base/bounty/1585) (on-chain id 599, Base).

![NOSTALGIA.EXE](og.png)

## What's inside

| Year | Era | What you get |
| --- | --- | --- |
| 1994 | The research page | NCSA Mosaic chrome, a hand-coded CERN-era personal page, a CSS globe, 14.4k modem |
| 1997 | The personal homepage | GeoCities starfield, marquee, under-construction badge, hit counter, webring, MIDI player |
| 2001 | The portal era | Yahoo-style portal, fake 468×60 banner, a period-correct pop-up, AIM buddy list |
| 2004 | The social network | MySpace profile, Top 8, glitter text, autoplay song, comments |
| 2007 | The video web | Early YouTube layout, “Charlie Bit My Finger”, star ratings, related videos |
| 2011 | The dashboard | Tumblr dashboard, “what is air”, animated Nyan Cat, notes and reblogs |
| 2016 | The feed | Phone-frame Instagram feed, stories, Pokémon GO card, group chat |

Extras:

- **Synthesized 56k dial-up handshake** (Web Audio, no audio files).
- **Working guestbook** stored in `localStorage` — no account, no server.
- **Hit counter**, keyboard navigation (`←`/`→`), random year, WebRing, Konami code.
- Fully responsive, reduced-motion aware, no trackers, no external requests, no cookies.
- Every era has a **time capsule** with sourced historical facts.

## Accuracy & sources

The layouts are **original recreations**, not screenshots and not an official archive. Historical claims link to primary/reference sources (CERN, Wikipedia, Internet Live Stats, ITU, the Wayback Machine). A consolidated source list is rendered at the bottom of the page. Trademarks and logos belong to their owners; this is a non-commercial love letter to the weird web.

If you spot an inaccuracy, open an issue or a PR.

## Run locally

No build step, no dependencies:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or just open `index.html` in a browser.

## Structure

```
index.html     page shell, SEO/Open Graph tags
styles.css     base chrome + one CSS block per era
app.js         era data (facts, culture, page markup) + interactions/audio
og.png         1200×630 Open Graph image (references POIDH #1585)
og-card.html   source for the OG image
og-shots/      era screenshots used in the OG collage
```

## License

MIT — see [LICENSE](LICENSE).

Made for [POIDH Bounty #1585](https://poidh.xyz/base/bounty/1585). Pics or it didn't happen.
