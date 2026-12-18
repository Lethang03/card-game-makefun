# Lanternchain — a night-market card duel

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Lethang03/card-game-makefun/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Lethang03/card-game-makefun/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

Madame Vesper, keeper of the night market, holds its last golden lantern.
Duel her with a hand of ember, tide, leaf and star cards — and keep your
lanterns lit in a row.

![Mid-duel: a two-link ember chain against Madame Vesper](screenshots/1-battle.jpg)

## How to play

Open `game/index.html` in a desktop browser — it runs fully offline from
static files, with no network requests and no build step.

- **Spend lanterns.** Every card shows its lantern cost in the gold orb.
  Lanterns refill each turn and grow as the duel deepens (3 → 6).
- **Chain one element.** Playing 🔥 ember, 🌊 tide, 🍃 leaf or ⭐ star cards
  back-to-back grows a chain; every link beyond the first adds **+1 damage**
  to your strikes. Switching element breaks the chain — plan the order.
- **Read the table.** Both duelists show health, shield, lanterns, deck and
  discard counts, and Madame Vesper's hand sits face-down across the felt.
  Strike ⚔, guard 🛡, mend 💚 and trick ✦ cards all print their numbers.
- **Win the lantern.** First duelist at 0 health loses. Shield absorbs
  damage and fades at the start of its owner's next turn; an empty deck
  reshuffles its discard. Score rewards damage, long chains and a fast win.
- 18 distinct cards (24-card decks), a heuristic opponent that heals when
  hurt, guards against your chains and finishes lethal, two difficulties
  (Market / Owl), a live duel log, floating damage numbers and synthesized
  WebAudio sound with mute.
- Keyboard: `1`–`7` play a card, `Enter`/`Space` end turn, `H` help,
  `M` mute, `R` restart. Mouse: click cards and buttons; hover lifts a card.

## Layout

- `game/index.html` — the whole game (markup, styles, card pool, AI, sound).
- `screenshots/` — four real renders: mid-duel battle, title screen,
  victory screen and defeat screen.
- `main.ts` — make.fun entrypoint (Node 22+): copies `game/` and
  `screenshots/` to the output directory and writes `dossier.json` with the
  vendored library in `vendor/makefun-game.ts`.
- `shots.json` — the screenshot staging queries used to capture the renders.

Run the entrypoint locally with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

<sub>Entered on [make.fun](https://make.fun/?ref=15dh68ty&utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
