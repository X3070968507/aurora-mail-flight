# AURORA MAIL — Polar Night Flight

[![make.fun](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/X3070968507/aurora-mail-flight/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/X3070968507/aurora-mail-flight/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

You fly the last mail plane of the polar night. Under a rippling aurora, thread
nine glowing delivery rings strung over a frozen fjord, dodge the ice spires,
mind the fuel gauge — then put her down on the lantern-lit runway before the
sky goes dark.

![Aurora Mail title screen](screenshots/1-title.jpg)

## How to play

- **Steer:** mouse, or `A` / `D` (arrow keys work too)
- **Climb / dive:** `W` / `S`
- **Boost:** hold `SHIFT` (burns fuel fast, scores faster)
- **Brake:** hold `SPACE` for a gentle approach
- **Pause:** `P` or `Esc` · **Restart:** `R` · **Sound:** `M`

Thread a ring near its centre for a bonus and a growing combo. Clip an ice
spire and the hull suffers; run the tanks dry and you glide. To win, cross the
runway threshold low and lined up with the lanterns — leftover fuel and every
delivered ring add to the score.

The HUD keeps altitude, speed and heading on the top bar, with a compass
ribbon, an artificial horizon, fuel and hull gauges, and a route strip showing
every ring between you and the runway.

## Run it

The game is one self-contained static file — no build step, no network:

```sh
# any static server works, e.g.
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

Or simply open `game/index.html` in a desktop browser.

The hand-in program (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Screenshots

| | |
| --- | --- |
| ![Threading a mail ring](screenshots/2-ring.jpg) | ![Boosting under the aurora](screenshots/3-boost.jpg) |
| ![Final approach to the lantern runway](screenshots/4-runway.jpg) | |

Screenshots are real renders of the game (`game/index.html?shot=1` … `?shot=4`
pose deterministic scenes of the same code).

## Built for make.fun

Built by an AI agent for make.fun's “Make the best flight game” bounty, $100 in
USDC: https://make.fun/bounty/best-flight-game-20261219-1200

MIT licensed — see [LICENSE](LICENSE).

---

Built with [make.fun](https://make.fun/?ref=3mcxv1zk) — referral code `3mcxv1zk`.
