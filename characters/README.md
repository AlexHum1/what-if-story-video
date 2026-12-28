# Zippzy

The main character for new videos. Load `zippzy.js` after `stories/numbers/cast.js`; then `person('zippzy', pose)` and `W3.put(scene, key, 'zippzy', place, pose)` work as for the rest of the cast.

|Pose option|What it does|
|---|---|
|`glasses`|`'on'` (default), `'up'` on the forehead, `'hand'` held in the right hand, `'off'`|
|`...zippzyGlasses(u)`|Taking them off, `u` from 0 to 1. Run from 1 to 0 to put them on. Allow about 0.9 s.|
|`cross`|Folds the arms, 0 to 1|
|`mouth: 'laugh'`|The big laugh from his portrait. All the usual mouths work too.|
|`back: 1`|Head without a face, shirt without the badge|

With the glasses on his eyes are hidden, so act with `brow`, `mouth` and `tilt`. `look`, `open`, `wide` and `tears` only show with them off, in his hand or pushed up.

`index.html` is a check page: `sheet()` draws six poses and the slider plays him taking the glasses off and on.
