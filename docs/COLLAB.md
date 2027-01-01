# Plan: shared crosswords with Firebase

Goal: one player shares a code, everyone fills the same grid live, and each player's letters get their own color.
Status: not built yet.

## Your part (Firebase console, https://console.firebase.google.com)
1. Create a project (for example `crosswalk`). Skip Analytics. Stay on the free Spark plan.
2. Realtime Database > Create database > US region > start in **locked mode**.
3. Authentication > Get started > Sign-in method > enable **Anonymous**.
4. Authentication > Settings > Authorized domains > add `richardcevans.github.io`.
5. Project settings > Your apps > Web (`</>`) > register the app (no Firebase Hosting).
6. Copy the `firebaseConfig` object. Check that it includes `databaseURL`.
7. Realtime Database > Rules > paste the rules below > Publish.

The web config is meant to ship in client code. The rules are what protect the data.
Never commit a service account key.

## Rules
```json
{
  "rules": {
    "rooms": {
      "$code": {
        ".read": "auth != null",
        "meta": {
          ".write": "auth != null && !data.exists()",
          ".validate": "newData.hasChildren(['date'])",
          "date": { ".validate": "newData.isString() && newData.val().length == 10" },
          "$other": { ".validate": false }
        },
        "players": {
          "$uid": {
            ".write": "auth != null && auth.uid == $uid",
            ".validate": "newData.hasChildren(['name','color'])",
            "name": { ".validate": "newData.isString() && newData.val().length <= 20" },
            "color": { ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 5" },
            "$other": { ".validate": false }
          }
        },
        "cells": {
          "$cell": {
            ".write": "auth != null && root.child('rooms').child($code).child('players').child(auth.uid).exists()",
            ".validate": "newData.hasChildren(['ch','by'])",
            "ch": { ".validate": "newData.isString() && newData.val().matches(/^[A-Z]$/)" },
            "by": { ".validate": "newData.val() == auth.uid" },
            "$other": { ".validate": false }
          }
        }
      }
    }
  }
}
```
Anyone signed in (including anonymously) who knows a code can read and join that room.
Nobody can list rooms. Any joined player can overwrite or erase any letter.

## Data
```
rooms/K7QMXP/meta            { date: "2027-01-01" }
rooms/K7QMXP/players/<uid>   { name: "Bob", color: 0 }
rooms/K7QMXP/cells/<r,c>     { ch: "A", by: "<uid>" }
```

## App changes
- `collab.js` (new module): load Firebase 13.1.0 from `https://www.gstatic.com/firebasejs/13.1.0/`
  (`firebase-app.js`, `firebase-auth.js`, `firebase-database.js`). Load it only when someone shares or joins,
  so solo play still works offline.
- Share button: make a 6-character code (no O/0 or I/1), write `meta` and your player, show the code and a `?room=CODE` link.
- Join button: enter code and name, open the room's date, pick an unused color.
- Typing writes one cell. Erasing removes it. An `onValue` listener on `cells` repaints everyone.
- Color each letter by its `by` player and show a name/color legend. "Show mistakes" stays a per-player setting,
  marked with a strikethrough so the player color stays visible.
- Undo reverts only your own actions, and skips a cell someone else has changed since.
- "Clear" in a room warns that it clears the grid for everyone.
- Solo progress stays in localStorage, separate from rooms.

## Watch out for
- Free plan limit: 100 simultaneous connections.
- Puzzles are generated on each device. Editing `words.js` or `gen.js` mid-game can give players
  different grids, so reload everyone after a deploy.
- Old rooms pile up. Delete them in the console now and then.

## Test
Two devices, one on cellular: join, type at the same time, lock a phone and return, try a bad code.

## Rename to Crosstalk (do this when sharing ships)
- Change the name in `index.html`, `manifest.webmanifest`, `README.md` and the share title in `app.js`.
  Bump versions as described in the README.
- Decided: rename the GitHub repo to `crosstalk` too. That changes the URL to `/crosstalk/`: old shared links break
  and installed apps need reinstalling. Saved progress should survive, since the site origin stays the same.
- Do the repo rename before inviting people. Bob renames it in GitHub Settings.
- New icon: same cross of tiles, with a design on the gold center tile (speech bubbles, see `docs/icon-crosstalk.png`).
