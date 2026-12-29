# Trapped on an island with your crush for 100 days: the full film

About 12 minutes, 1080p. The story is Zippzy's; Aiden narrates every part. Reuses `../island`, `../wizard`, `../numbers` and `../numbers-3d`.

| File | What it holds |
| --- | --- |
| `script.py` | The narration, one line per row; writes `script.json` |
| `voice.py`, `fit.py` | Record the lines, then trim them and write `voice/` with `lines.js` |
| `kit.js` | Shared helpers, extra cast (Ruby's mom and brother, the captain), props, and five places: `sunny` sea, `party` deck, `wash` room, `jungle`, `cave` |
| `part1.js` to `part5.js` | The shots: ship and day 1; days 3 to 52; 63 to 95; 97 to 100; home and Monday |
| `sound.py` | Music and effects, placed from the same line times |
| `render.py` | Pictures, sound, MP4 and captions |

Every shot starts from a voice line: `sh('d4', ...)` begins just before line d4, `sh(part('d4', .5), ...)` halfway through it. `CU` is a face close-up. The voice is never sped up or slowed down.

```
python script.py
python voice.py MODEL_DIR RAW_DIR          # skips lines already recorded; name lines to redo them, d4=7 sets the seed
python fit.py RAW_DIR
CHROMIUM=... python render.py --out DIR --workers 4
```
A stopped render carries on from the finished pieces in `DIR/pieces-1920`; delete a piece to draw it again.
