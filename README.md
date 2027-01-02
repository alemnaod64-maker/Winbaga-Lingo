# Winlingo

A game that teaches German to Eritrean and Ethiopian learners: 217 lessons on a 3D map, 18 grammar topics, 125 verbs, conversations, listening, speaking and a bicycle race for *der, die, das*.

## Get the test app
Open **Releases** on this page and tap `Winlingo.apk` on an Android phone or tablet (Android 8 or newer). A new one appears after every change to `main`. It installs beside the Google Play version and keeps progress between updates.

## Where things are
| Folder | What |
|---|---|
| `app/src/main/assets/www` | The app: pages, lessons, 3D game, sounds |
| `.../course.js`, `course2.js` | Words, sentences, grammar steps, conversations |
| `.../i18n.js` | Tigrinya and Amharic texts (beta, not yet checked by native speakers) |
| `app/src/main/java` | The Android shell: German voice, speech recognition, back button |
| `tests` | Checks that every lesson is complete |
| `store` | Icon, banner, screenshots, listing text, privacy policy |

## Google Play version
Needs an upload key saved in Settings > Secrets and variables > Actions as `UPLOAD_KEYSTORE_BASE64`, `UPLOAD_KEYSTORE_PASSWORD`, `UPLOAD_KEY_ALIAS`, `UPLOAD_KEY_PASSWORD`. Never put the key itself in this repository. `app/test.keystore` is a public test key and must not be used for Google Play.

## Not in the Android app yet
The AI teacher and AI writing correction need a server. They are hidden in this version.

## The 3D world

The source is in `world3d`. After a change: `cd world3d && npm install && npm run build`, which writes `app/src/main/assets/www/game.js`.

## The website

`docs` is the public page (GitHub Pages, branch main, folder /docs). `docs/play` is a copy of `app/src/main/assets/www`: copy it again after every change.
