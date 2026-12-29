# Octopus

A Crew theme for [Crewdeck](https://github.com/syahmi-the-dev/Crewdeck): octopuses in place of the robots.

- **Main agents** are an octopus in a sailor cap; the band of the cap has the colour of the status.
- **Subagents** are small squids in the colour of the kind of subagent.
- 52 animations, 3 to 7 for each status. It types, drinks and hammers at the same time, spins four plates, plays a whole band,
  signals with flags when it needs you, brings you a message in a bottle, and hides in its own ink or ties itself in a knot when
  something fails.
- Its own short sounds, for people who turn sounds on.

![The octopus and its squid in six statuses](preview.png)

## Install

In Crewdeck: the robot button in the top bar → Add another one, paste the address of this repository, Install. Then choose Octopus for
main agents, subagents, or both.

## Change it

```
npm install
npm run build
```

`source/character.mjs` has the two bodies, `source/own.mjs` the moves only this theme has and which status each move goes with,
`source/moves.mjs` the everyday moves, and `source/kit.mjs` the rig and the things they hold. `source/build.mjs` writes `captain.glb`,
`helper.glb`, `theme.json` and the sounds. Commit those: Crewdeck reads nothing else.

Check it from a copy of Crewdeck: `node scripts/crew-theme.mjs <this folder>`.

## Licence

MIT, see [LICENSE](LICENSE).
