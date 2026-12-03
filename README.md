## Actualizar contenido

- **MOM:** busca `id="mom"` en `index.html` y cambia nombre, fecha, estadísticas, descripción y ruta de imagen. El botón de ampliación toma automáticamente esa imagen. Agregar una foto a la carpeta por sí solo no actualiza el contenido.
- **Resultados:** añade un objeto a `PARTIDOS` con `tipo: "km0"`, `jornada`, `gf`, `gc`, `fecha` e `img`. Usa `tipo: "liga"` para Sahop y `"amistoso"` para amistosos. Los registros se ordenan del más reciente al más antiguo.
- **Noticias:** agrega un objeto al inicio de `NOTICIAS` con `titulo`, `resumen` e `img`/`alt`, o `video` para un MP4. Respeta mayúsculas y minúsculas en las rutas.
- **Estadísticas de jugadores:** pega el texto de la jornada en `estadisticas.txt` y ejecuta `python actualizar_estadisticas.py` (o `py actualizar_estadisticas.py`). El script detecta la jornada, los goles y las asistencias, actualiza `ESTADISTICAS` en `index.html`, guarda un respaldo en `backups/` y avisa si los goles no cuadran con los marcadores de la KM 0. Usa `--check` para revisar antes de escribir. También puedes editar `ESTADISTICAS` a mano si lo prefieres.
- **Sugerencias:** solo cambia el endpoint público en `js/config.js`; los secretos se configuran en Cloudflare y Apps Script.
- **Wrapped 2026:** las cinco postales están en `img/Wrapped-2026/` y sus datos en el arreglo `WRAPPED` de `index.html`. El orden de la lista es el orden del visor. La música es `audio/berrydeep-80s-retro-wave.mp3`.

## Entrega y comprobación

No hay compilación para el frontend. Conserva `index.html`, `js/`, `img/` y `audio/` juntos. `feedback-worker/` y `google-apps-script/` contienen los componentes que debes configurar aparte. La entrega no incluye credenciales.

Puedes ejecutar las pruebas del servidor con `node --test tests/feedback.test.mjs`. Usan respuestas simuladas: la verificación real en Google Sheets requiere completar la configuración. Las pruebas del botón de calendario se ejecutan con `node --test tests/calendario.test.mjs`.

---

# Fundación MAC CF

Website for **Fundación MAC CF**, an amateur football club from Mazatlán, Sinaloa, founded by a group of friends in 2025. The club's motto is simple: faith, patience and good humor matter more than winning, and the goal of every match is to *connect two passes in a row*.

The site is a static, mobile-first page that presents the team, publishes club news and match results, points visitors to the venue and the club's social networks, and collects feedback from teammates.

**Live site:** `https://anghecrazy010.github.io/Fundacion-Mac-website-ofc/`

<!-- Add a screenshot after publishing: save it as docs/preview.png and uncomment the line below.
![Site preview](docs/preview.png)
-->

## Features

- **Navigation bar:** a sticky top bar with links to the main sections and two highlighted buttons, **Wrapped** and **Balón de Oro**.
- **Balón de Oro ceremony:** an awards gala for the club's first 2026 awards. Winners are hidden at first and revealed one by one in a full-screen ceremony with music and confetti, or all at once for visitors who prefer to skip it.
- **Wrapped 2026:** a five-slide recap of the club's year — goals, locker-room songs, the liguilla joke and the winning streak — shown as numbered cards and in a full-screen story viewer with music, progress bars, keyboard and swipe navigation.
- **Team presentation:** crest, story, values and a short fact sheet.
- **Club news:** a section with the club's latest announcements, shown as image cards (for example, the new crest reveal and the president's official statement). Each card has a title and a short text, and tapping an image opens it enlarged so the text inside the graphic is easy to read on a phone. News is stored as data, newest first.
- **Next match:** a featured pre-match image taken from the `img/Novedades/` folder. The most recently added image is shown until its match day is over; after that a "to be defined" card takes its place, showing a set of "technical difficulties" images that rotate every 10 seconds.
- **Player statistics:** a goals-and-assists table for the Betos League · KM 0 squad, with team totals and a highlighted top scorer. It is built from data and checked against the match scores.
- **Results:** a rotating carousel of the result graphics the club publishes on Instagram, a full results table and a win/draw/loss record. Results are split into three tabs, **Betos League · KM 0**, **Liga Fut 9 · Sahop** and **Amistosos**, so friendlies never affect the league record.
- **Venue:** address with a link that opens directions in Google Maps.
- **Social links:** Instagram (`@fmac_fc`) and Facebook.
- **Feedback section:** an inline form with optional name, category and message; Cloudflare Worker forwards validated messages to Google Sheets.
- **Light and dark themes** that follow the visitor's system setting.

## Page order

1. Navigation bar (sticky)
2. Hero (crest, motto, social buttons)
3. Balón de Oro ceremony
4. Wrapped 2026
5. Club news
6. Next match
7. The team (story and fact sheet)
8. Values
9. Results (league and friendlies)
10. Player statistics (Betos League · KM 0)
11. Venue
12. Feedback
13. Social links and footer

## Tech stack

| Area | Choice |
|---|---|
| Markup, styles, behavior | Plain HTML, CSS and vanilla JavaScript in a single `index.html` (no build step, no dependencies) |
| Typography | [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display) for headings and [Barlow](https://fonts.google.com/specimen/Barlow) for text, loaded from Google Fonts |
| Hosting | GitHub Pages |
| Automation | Python scripts: Pillow to prepare the images, a standard-library helper (`actualizar_estadisticas.py`) to update the statistics from plain text, and, optionally, the Google Drive API to download images |
| Feedback storage | Inline form → Cloudflare Worker → Apps Script → Google Sheets |

## Project structure

```
fundacion-mac/
├── index.html              # The whole site: markup, styles and script
├── README.md
├── actualizar_estadisticas.py  # Rewrites ESTADISTICAS in index.html from estadisticas.txt
├── estadisticas.txt            # Plain-text goals and assists for the latest matchday
├── backups/                    # Timestamped copies of index.html (created by the script)
├── js/
│   └── calendario.js       # Builds the Google Calendar link and the .ics file for the next match
├── tests/
│   └── calendario.test.mjs # Tests for the calendar logic (node --test)
├── audio/
│   ├── UEFA Champions League.mp3      # Ceremony music (added by the club)
│   └── berrydeep-80s-retro-wave.mp3   # Royalty-free Wrapped 2026 music
├── img/
│   ├── logo_azul.png       # Club crest (also used as the favicon)
│   ├── Balon_de_oro/       # Award images: Ondeado.jpg, Mas tranquilo.jpg, Revelacion y carnicero.jpg,
│   │                       #   Bota de oro.jpg, Balon de oro.jpg, Balon de playa.jpg
│   ├── Wrapped-2026/       # Wrapped slides: Wrapped-2026-1.jpg … Wrapped-2026-5.jpg
│   ├── dif/                # "Technical difficulties" images that rotate when there is no next match
│   ├── Noticias/           # Club news images: decla_presi.jpg, nuevo_escudo.jpg …
│   ├── Liga Sahop/         # League result images: j1.jpg … j9.jpg
│   ├── Amistosos/          # Friendly result images: a1.jpg … a3.jpg
│   └── Novedades/          # Pre-match images (filled by the sync script)
│       ├── novedades.js    # Generated index read by the page
│       └── 2026-10-18_jornada-8.jpg
└── scripts/
    ├── descargar_drive.py  # (Optional) downloads images from a Drive folder with the Drive API
    ├── sync_novedades.py   # Resizes images in img/Novedades/ and writes its novedades.js index
    └── nuevo_partido.py    # Asks for rival, time and venue and saves them in img/Novedades/partidos.json
```

> **Note:** GitHub Pages is case-sensitive. Folder and file names in `index.html` must match the real names exactly, including capital letters and spaces.

## Balón de Oro ceremony

The "Balón de Oro" section (`#balon-de-oro`) presents the club's first awards gala (2026 edition). It sits right below the hero and is reachable from the gold button in the navigation bar. It has a black and gold look, matching the award graphics.

How it works:

- **Hidden winners.** The section starts with one face-down card per award, showing only the category name. An award's image is not even loaded until it is revealed, so nothing is spoiled.
- **Ceremony.** The "Abrir la ceremonia" button opens a full-screen dialog and starts the music. Each award is revealed with "Revelar ganador", then the visitor moves on with "Siguiente premio". The award marked as the main one gets confetti. The dialog has a mute button and an exit button, and the music fades out when it closes.
- **Skip.** "Ver todos los ganadores" reveals every card at once, without music.
- **Cards.** Once revealed, each card shows the image, the category, the winner with their position and a short line. Tapping an image opens it enlarged (the same viewer used by the news section).

### Awards data

Awards are plain data in the `PREMIOS` array, near the end of the `<script>` block in `index.html`. **The order of the list is the order of the ceremony.**

```js
var PREMIOS = [
  {
    categoria: "Bota de Oro", ganador: "Juan", posicion: "Delantero",
    frase: "El único premio objetivo.",
    img: "img/Balon_de_oro/Bota de oro.jpg",
    alt: "Bota de Oro: Juan, de traje y corbata negra, sostiene una bota de fútbol dorada."
  },
  {
    categoria: "Balón de Oro", ganador: "Kevin", posicion: "Mediocampista",
    frase: "Todos sus amigos y familiares votaron por él.",
    img: "img/Balon_de_oro/Balon de oro.jpg",
    alt: "Balón de Oro: Kevin, de esmoquin, besa un balón de oro.",
    principal: true
  }
];
```

| Field | Meaning |
|---|---|
| `categoria` | Award name, shown on the cover and as the heading. |
| `ganador` | Winner's name. |
| `posicion` | Winner's position or alias, shown after the name. Can be an empty string. |
| `frase` | Short line shown under the winner. |
| `img` | Path to the award graphic, ideally 1080 × 1350 px (4:5). |
| `alt` | Description of the image for screen readers. |
| `principal` *(optional)* | `true` for the main award: it gets a gold glow in the grid and confetti when revealed. |

In the current edition the ceremony runs: Ondeado del año, El que se la navega más tranquilo, Revelación y Carnicero del año, Bota de Oro, Balón de Oro and, as a closing joke, a consolation prize.

If `PREMIOS` is empty, the section and its navigation button hide themselves.

### Music

Put the audio file at `audio/UEFA Champions League.mp3`, or change the `src` of the `<audio>` tag inside the Balón de Oro section if you use another name. Notes:

- Browsers block sound that starts on its own when a page loads, so the music starts when the visitor taps "Abrir la ceremonia". That tap is what allows it to play.
- If the file is missing, the ceremony still works, just without sound.
- Music is usually protected by copyright, and this is a public site. Use audio the club has the rights to, or accept the risk consciously.

### Adding an award

1. Save the image in `img/Balon_de_oro/`.
2. Add a block to `PREMIOS` in the position where it should appear in the ceremony.
3. Check it locally, then commit and push.

## Wrapped 2026

The "Wrapped 2026" section (`#wrapped`) is the club's year in five postcards: the cover, the goals, the locker-room playlist, the liguilla joke and the winning streak. It sits right below the Balón de Oro ceremony and is reachable from the **Wrapped** button in the navigation bar. It has its own dark, near-black look with green, violet and pink accents taken from the slides, so it stands apart from the blue site palette.

How it works:

- **Numbered cards.** The five images are shown as cards numbered 01 to 05, in the same order as the data list. On wide screens they sit side by side; on phones they become a horizontal, snap-scrolling strip. Tapping a card opens the viewer at that slide.
- **Full-screen viewer.** The viewer fills the viewport with the image and shows a progress bar per slide, the slide number (`01 / 05`), its title and its caption. It works with the on-screen arrows, the arrow keys, Home/End and horizontal swipes. Esc or the close button leaves. The counter, title and caption are announced to screen readers.
- **Auto-advance and pause.** Each slide stays for 11 seconds and then moves on by itself; the active progress bar fills during that time. The pause button stops the countdown (and the bar animation), and pressing it again resumes. Clicking a progress bar jumps straight to that slide.
- **Music.** The audio starts when the visitor opens the viewer, fades in, loops and fades out when it closes. There is a mute button, and if the file is missing the viewer still works, just in silence.
- **Fullscreen.** Where the browser supports it, the viewer has a fullscreen button (the dialog already covers the whole screen; this hides the browser chrome too).
- **Reduced motion.** Visitors who prefer reduced motion get no auto-advance, no image transition and no progress animation: they move between slides manually.

### Slides data

Slides are plain data in the `WRAPPED` array, near the end of the `<script>` block in `index.html`, right after the Balón de Oro code. **The order of the list is the order of the viewer.**

```js
var WRAPPED = [
  {
    titulo: "Wrapped 2026",
    frase: "Nuestro año, en cinco postales.",
    img: "img/Wrapped-2026/Wrapped-2026-1.jpg",
    acento: "#9ff0a7",
    alt: "Portada del Wrapped 2026 de Fundación MAC, en tonos verdes, azules y oscuros."
  },
  {
    titulo: "Nos gusta meterla",
    frase: "25 goles en apenas 5 jornadas. Antes nos mentían esos goles en un partido.",
    img: "img/Wrapped-2026/Wrapped-2026-2.jpg",
    acento: "#ff6b81",
    alt: "Gráfica del Wrapped con el texto: En apenas 5 jornadas, metimos 25 goles…"
  }
];
```

| Field | Meaning |
|---|---|
| `titulo` | Slide heading, shown on the card and in the viewer. |
| `frase` | Short caption under the image. It is also the written summary for search engines and screen readers. |
| `img` | Path to the slide, ideally 1080 × 1350 px (4:5). |
| `acento` | Hex color used for the card number, the title and the ambient glow of that slide. Pick it from the image so each slide keeps its own mood. |
| `alt` | Description of the image for screen readers. |

In the current edition the five slides are: the cover, *Nos gusta meterla* (the 25 goals), *Canciones para nuestros hijos* (the team playlist with nicknames), *¿Liguilla? Eso es un hecho* and *Estado: LOCURA* (three wins in a row).

If `WRAPPED` is empty, the section and its navigation button hide themselves.

### Music

Put the file at `audio/berrydeep-80s-retro-wave.mp3`, or change the `src` of the `<audio>` tag inside the Wrapped section if you use another name. Notes:

- Browsers block sound that starts on its own when a page loads, so the music starts when the visitor taps **Ver el Wrapped** (or a card). That tap is what allows it to play.
- If the file is missing, the viewer still works, just without sound.
- This track is meant to be royalty-free. Keep its license or the author's credit next to the file, and avoid replacing it with copyrighted music on a public site.

### Adding or replacing a slide

1. Save the image in `img/Wrapped-2026/` at 1080 × 1350 px (4:5). GitHub Pages is case-sensitive, so match the path exactly.
2. Add a block to `WRAPPED` in the position where it should appear, or edit an existing one.
3. Set `acento` to a color that appears in the new image, and write a useful `alt` and `frase`.
4. Check it locally, then commit and push.

## Club news (Noticias)

The "Noticias" section sits right before "Próximo partido". Each news item is an image (a graphic the club also shares on social media) plus a title and a short text written in the page itself. The short text matters because search engines and screen readers cannot read the words inside an image.

News items are plain data in the `NOTICIAS` array, near the end of the `<script>` block in `index.html`. The most recent item goes first:

```js
var NOTICIAS = [
  {
    titulo: "Nuevo escudo",
    resumen: "Presentamos el nuevo escudo de Fundación MAC: azul rey, dos balones amarillos y el año 2025.",
    img: "img/Noticias/nuevo_escudo.jpg",
    alt: "Noticia: nuevo escudo. El escudo de Fundación MAC al centro, rodeado de fotos del equipo y de la cancha.",
    fecha: "18 de octubre de 2026"
  }
];
```

| Field | Meaning |
|---|---|
| `titulo` | Headline shown under the image. |
| `resumen` | Short text shown under the headline. |
| `img` | Path to the news graphic, ideally 1080 × 1350 px (4:5). |
| `alt` | Description of the image for screen readers. |
| `fecha` *(optional)* | Free text shown above the headline, for example `"18 de octubre de 2026"`. |

How it behaves:

- Cards are laid out side by side on desktop and stacked on phones.
- Tapping an image opens it enlarged in a native `<dialog>` element. It closes with the "Cerrar" button, by tapping outside the image, or with the Esc key.
- If `NOTICIAS` is empty, the whole section hides itself.

### Adding a news item

1. Save the image in `img/Noticias/`, for example `img/Noticias/noticia-3.jpg`.
2. Copy a block inside `NOTICIAS`, paste it at the top of the list and change its data.
3. Check it locally, then commit and push.

Before publishing a graphic, check its text for typos. For example, the first news image currently shows literal `**` markers around its last sentence, left over from Markdown formatting.

## Next match image (Novedades)

The "Próximo partido" section shows the pre-match graphic. It works in three parts:

1. **One folder.** The image goes into `img/Novedades/`, either placed by hand or downloaded there by `scripts/descargar_drive.py` (Drive API). There is no separate source folder.
2. **Sync script.** `scripts/sync_novedades.py` looks at the images in that folder, shrinks any larger than 1080 × 1350 px in place and writes `novedades.js` in the same folder. This small index lists each image by file name, match date, title and the moment it was added. (GitHub Pages cannot list a folder, so the page needs this index.) The page prepends `img/Novedades/` to the file name, so the script needs no web path and does not inspect `index.html`.
3. **Page.** It picks the **most recently added** image. When the **match day is over** (Mazatlán time) it hides the image (and the calendar buttons) and shows "Por definir" with a short note instead.

File names must start with the **match date**. The league is read from the name; the rest of the match details are written in a small file next to the images:

```
2026-10-18_jornada-8.jpg          →  "Jornada 8", Liga Fut 9 · Sahop
2026-12-09_Jornada-5-km.jpg       →  "Jornada 5 km", Betos League · KM 0
2026-12-12_amistoso.jpg           →  "Amistoso"
```

| Part of the name | Meaning |
|---|---|
| `AAAA-MM-DD` | Match date (required). |
| `km` | The match belongs to **Betos League · KM 0**. `amistoso` marks a friendly. With neither, it is **Liga Fut 9 · Sahop**. |

Files without a valid `YYYY-MM-DD` prefix are skipped and reported by the script. Keep names without accents or spaces where you can, since GitHub Pages is case-sensitive.

**Match details in `partidos.json`.** The opponent and kick-off time usually appear only inside the matchday graphic, and reading text out of a stylised image is unreliable (the opponent is often a logo), so they are typed once into `img/Novedades/partidos.json`, one entry per match date:

```json
{
  "2026-12-07": { "rival": "La Profesión", "hora": "20:30" },
  "2026-12-12": { "rival": "Halcones", "hora": "18:00",
                  "lugar": "Cancha Los Pinos, Mazatlán", "mapa": "https://maps.app.goo.gl/..." }
}
```

All fields are optional. `hora` uses the 24-hour clock (`20:30`); an invalid time produces a warning. Keys can also be a full image file name when two matches share a date. Entries whose key starts with `_` are ignored (handy for notes). As a shortcut, the file name may carry the time as `20h30` and the opponent after `vs-` (`2026-12-07_Jornada-14_vs-La-Profesion_20h30.jpg`); if the same detail appears in both places, `partidos.json` wins.

**Assistant: `nuevo_partido.py`.** Instead of editing `partidos.json` by hand, run `python nuevo_partido.py` (next to `sync_novedades.py`). It lists the latest images, asks for the opponent, the kick-off time (it understands `9:40 pm`, `21:40` or `21h40`) and, only if needed, a different venue; then it saves the entry in `partidos.json` without touching the others and offers to refresh `novedades.js` right away. Running it again for the same match shows the saved answers as defaults, so corrections are quick.

**Venue.** It comes from the league, through the `SEDES` table at the top of `sync_novedades.py`: Betos League · KM 0 plays in front of Parque Central (Tellería) and Liga Fut 9 · Sahop on Av. Ejército Mexicano, each with its Google Maps link. Friendlies have no fixed venue, so they get none unless `lugar` (and optionally `mapa`) is given in `partidos.json`.

### Step 1: prepare the images (local)

Set `ORIGEN_POR_DEFECTO` at the top of `scripts/sync_novedades.py` to the full path of your local `img/Novedades/` folder (on Windows, build it with `Path.home() / "Folder" / "Subfolder"` so backslashes are not an issue). Put the image there and run:

```bash
pip install pillow
python scripts/sync_novedades.py
```

The script prints the path of the index it wrote and which image the page will show. Running it again is safe: images already small enough are left alone and the "added" timestamps are preserved. The script never touches Git.

Example of the generated `novedades.js`:

```js
var NOVEDADES = [
  { "archivo": "2026-12-07_Jornada-14.jpg", "partido": "2026-12-07", "titulo": "Jornada 14",
    "hora": "20:30", "rival": "La Profesión", "liga": "liga",
    "lugar": "Av. Ejército Mexicano, Tellería, 82017 Mazatlán, Sin.", "mapa": "https://www.google.com/maps/…",
    "subido": "2026-11-30T18:34:18-07:00" }
];
```

Hiding the image after the match is done by the page, not the script: once the match date is before today (Mazatlán time), the card switches to "Por definir". No re-run is needed for that.

### Add to calendar

When the page shows an upcoming match, the card under the date offers two buttons:

- **Google Calendar:** opens Google Calendar with a new event already filled in.
- **Apple, Outlook or other (.ics):** downloads an `.ics` file that the phone's calendar app (iPhone, Android, Outlook…) opens to save the event.

The event has the title *Fundación MAC CF vs Rival*, the date and time (Mazatlán time zone), the matchday and league, the opponent, the venue address with its Google Maps link, and a link to the site. The `.ics` also adds a reminder one hour before. Matches are given a one-hour duration. Without a time in `partidos.json` the event is saved as an **all-day event** with "time to be confirmed" in the description; without an opponent the title is *Fundación MAC CF · Jornada N*.

The venues live in `SEDES` in `sync_novedades.py`, the league labels in `LIGAS` in the "Próximo partido" script of `index.html`, and the duration and UTC-7 offset in `js/calendario.js`. The logic lives in `js/calendario.js` as plain functions and is covered by `tests/calendario.test.mjs`. Nothing is sent to any server: the link and the file are built in the visitor's browser.

### Step 2 (optional): download the images from Google Drive

```bash
pip install google-api-python-client google-auth-httplib2 google-auth-oauthlib
python scripts/descargar_drive.py --carpeta "https://drive.google.com/drive/folders/FOLDER_ID" --listar   # only list
python scripts/descargar_drive.py --carpeta "https://drive.google.com/drive/folders/FOLDER_ID"            # download
```

It uses the Google Drive API with **read-only** access. The OAuth credentials (`credentials.json`) and the saved login (`token.json`) live in `~/.fmac_drive/`, outside the repository, and must never be committed. The setup steps are at the top of the script. Only new or modified images are downloaded, and each image's real Drive creation time is saved in `drive_fechas.json`, so `sync_novedades.py` knows which image was uploaded last even when many are downloaded at once. It downloads straight into the project's `img/Novedades/` by default, so after downloading you only need to run `sync_novedades.py`.

### Fallback images (img/dif/)

When there is no upcoming match image (nothing new in `img/Novedades/`, or the match day is already over), the "Próximo partido" card shows "Por definir" together with a set of "technical difficulties" images from `img/dif/`. They rotate every 10 seconds.

- **The Novedades logic is unchanged.** As soon as a new image is added to Novedades, it replaces the rotation.
- **Image list.** The images are listed in the `DIFICULTADES` array, just above the "Próximo partido" code in `index.html`. To add one, put the file in `img/dif/` and add its path to the list.
- **Original size.** Each image is shown at its real size: it is never stretched or cropped, only shrunk when it does not fit. Images are centered in a fixed 4:3 box, so the page does not jump when a taller or smaller image appears. Small images stay small instead of getting blurry.
- **Missing files are skipped.** The page checks which images load before it starts rotating. A wrong file name does not break the rotation: that image is skipped and a warning is written to the browser console (F12). If none of them loads, the static image written in the HTML stays.
- **Reduced motion.** Visitors who prefer reduced motion see only the first image, with no rotation, the same way the results carousel behaves.

### Local first, then published

The project folder on the computer is the **development copy**: nothing there is visible to anyone. Check the page locally (`python -m http.server`) and, when everything looks right, publish manually with `git add`, `git commit` and `git push`, which updates GitHub Pages, the **production site**. Neither script runs Git.

## How the results work

Results are stored as plain data at the top of the `<script>` block in `index.html`. One entry per match:

```js
var PARTIDOS = [
  { tipo: "liga",     jornada: 1, gf: 0, gc: 3, img: "img/Liga Sahop/j1.jpg" },
  { tipo: "amistoso", num: 1,     gf: 0, gc: 0, img: "img/Amistosos/a1.jpg" }
];
```

| Field | Meaning |
|---|---|
| `tipo` | `"liga"` or `"amistoso"`. Decides which tab the match appears in. |
| `jornada` / `num` | Matchday number for league games, sequence number for friendlies. |
| `gf` | Goals scored by Fundación MAC. |
| `gc` | Goals conceded. |
| `img` | Path to the result graphic. |
| `fecha` *(optional)* | Match date as `"YYYY-MM-DD"`. When present on all matches of a tab, results are ordered by date instead of by matchday. |

The outcome (win, draw or loss), the table and the record are all calculated from `gf` and `gc`, so adding a match only requires one new line plus its image. The score always lists the club's goals first, whatever the layout of the result graphic.

An opponent name field (`rival`) is planned but not displayed yet.

### Adding a new result

1. Save the image in the matching folder, for example `img/Liga Sahop/j10.jpg`.
2. Add a line to `PARTIDOS`.
3. Commit and push.

Images are resized to about 540 × 675 px before publishing, which is enough for the carousel and keeps the page fast on mobile data.

## Player statistics (Estadísticas)

The "Estadísticas" section sits right after the results. It shows two summary cards (total goals and total assists) and a performance table with one row per player: rank, name, goals and assists. It lives on a blue band like the social links, and its cards follow the light and dark themes of the site. A nav link ("Estadísticas") jumps to it.

Data is plain data in the `ESTADISTICAS` object, in the `<script>` block of `index.html`, next to the other data lists:

```js
var ESTADISTICAS = {
  corte: "Jornada 5",
  jugadores: [
    { nombre: "Rogelio Serna Loaiza", goles: 6, asistencias: 3 },
    { nombre: "Jorge Ragde Chávez Rojas", goles: 4, asistencias: 3 },
    { nombre: "Anghelo Rafael Rodríguez Aramburo", goles: 0, asistencias: 1 }
  ]
};
```

| Field | Meaning |
|---|---|
| `corte` | Last matchday included in the numbers. It is shown in the subtitle ("Datos hasta la Jornada 5"), so update it every time the table changes. |
| `nombre` | Player name as it should appear. |
| `goles` / `asistencias` | Totals for the season. Use `0` when there are none; the table shows a dash. |

How it behaves:

- **Ordering and totals are automatic.** Rows are sorted by goals and then assists (ties keep the order of the list), the rank numbers are assigned by position, and the two summary cards are the sums of the list. Players with the most goals get the gold highlight.
- **Data check.** The goals in the table should add up to the goals scored in the `km0` matches of `PARTIDOS`. If they do not, the browser console (F12) shows a warning with both totals. With the current data both are 25 (matchdays 1 to 5), which is how the `corte` was confirmed. Assists cannot be checked this way because the results only carry scores.
- **Empty list.** If `jugadores` is empty, the section and its navigation link hide themselves.
- **Accessibility.** The table has a (visually hidden) caption, column headers with text labels for screen readers (the emojis are decorative) and a keyboard-focusable scroll area on narrow screens.

### Updating the statistics

The usual flow is plain text in, updated table out:

1. Paste the text that is shared after the matchday into `estadisticas.txt`. It is the season total for each player, not just that matchday's goals. It only needs a `Jornada N` line, a `GOLES` block and an `ASISTENCIAS` block, with lines such as `6 - Rogelio Serna Loaiza` (the reverse, `Rogelio Serna Loaiza - 6`, also works).
2. Review the change without writing anything:

   ```bash
   python actualizar_estadisticas.py --check
   ```

3. Apply it:

   ```bash
   python actualizar_estadisticas.py
   ```

   The script rewrites `ESTADISTICAS` in `index.html`, saves a timestamped copy in `backups/` (the last 20 are kept) and prints the totals. It warns when the goals do not add up to the `km0` scores in `PARTIDOS`, when the matchday is not in `PARTIDOS`, or when a line cannot be read. Use `--strict` to turn those warnings into errors, `--jornada 6` to force the matchday and `--sin-backup` to skip the backup.

4. Add the match to `PARTIDOS` if it is not there yet, open the page locally and check that the console shows no warning.
5. Commit and push.

You can still edit `ESTADISTICAS` by hand; the page sorts the rows and calculates the totals either way. Use `python actualizar_estadisticas.py -` to read the text from the clipboard or another command instead of the file, and `--html` to point at a different `index.html`. If you want to keep the text of every matchday, save it as `estadisticas/jornada-5.txt` and pass that path; `estadisticas.txt` can stay as the current one. If you use Git, add `backups/` to `.gitignore`. The script uses only the Python standard library (3.8 or newer), so there is nothing to install.

## Running locally

No installation is needed. Open `index.html` in a browser, or serve the folder to mimic the real site:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deploying to GitHub Pages

1. Push the project to a public repository (for example `fundacion-mac`).
2. In the repository, go to **Settings → Pages**.
3. Under *Build and deployment*, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, and save.
4. After a minute or two the site is available at the URL shown on that page.

Every `git push` to `main` updates the site automatically. A custom domain is optional and can be connected later without changing the code.

## Configurar sugerencias

El formulario está dentro de la página. Consulta [CONFIGURAR_GOOGLE_SHEETS.md](CONFIGURAR_GOOGLE_SHEETS.md) para conectar Google Sheets mediante el Worker de Cloudflare. La web continúa en GitHub Pages; ya no se usa Google Forms.

## Design notes

- **Palette** taken from the new crest: royal blue (`#0078d0`), ball yellow (`#ffcc1a`) and white. It lives in a handful of CSS variables at the top of the stylesheet:

  | Variable | Use |
  |---|---|
  | `--brand` | Royal blue, used on the hero, the social band and the map caption |
  | `--ink` | Deeper blue (`#00457f`), used on the footer and image placeholders |
  | `--gold` | Ball yellow, used for highlights, borders and main buttons (the name is kept from the previous gold palette) |
  | `--accent` | Blue for text on light backgrounds (`#0066b8`) and on dark ones (`#6cbcff`) |

  The blue bands stay the same in both themes, and the rest of the page switches between a light and a dark palette. Changing `--brand`, `--gold` and `--accent` is enough to try a different look.
- **Crest on blue.** The new crest image has a white background, so it is shown clipped to a circle (`border-radius: 50%`) with a soft shadow, which avoids a white square over the blue hero.
- **Navigation bar.** It stays at the top while scrolling, uses the deep blue (`--ink`) and highlights the Wrapped link with a green-to-violet gradient and the Balón de Oro link in gold. On phones it scrolls sideways instead of wrapping, and the club name next to the crest is hidden to save space. Anchored sections leave room for the bar so headings are not covered.
- **Fallback images.** The "technical difficulties" images use a fixed 4:3 box with the image centered at its natural size (`max-width` and `max-height` of 100%, never upscaled), so quality is preserved and the layout stays stable while they rotate with a soft fade.
- **Statistics band.** The statistics section reuses the blue social-band background with a gold top border. The white table card is the site's `--surface`, so it turns dark in dark mode, and the colors for leaders, third place and assists are variables (`--star`, `--bronze`, `--assist`) with a darker value on light backgrounds and a lighter one on dark backgrounds to keep the text readable.
- **Gala look.** The Balón de Oro section and its dialog use their own black and gold colors, separate from the site palette, so they match the award graphics. Animations (pulsing curtain, reveal, confetti) are turned off for visitors who prefer reduced motion.
- **Wrapped band.** The Wrapped 2026 section is deliberately the darkest block on the page: a near-black band with green, violet and pink glows sampled from the slides. Each card carries its own `acento`, which tints its number, title, hover border and the ambient light behind the image in the viewer, so the section changes mood from slide to slide without leaving the palette. The viewer uses story-style progress bars instead of page numbers alone, and all motion is disabled under `prefers-reduced-motion`.
- **Mobile first.** Layouts collapse to a single column on narrow screens, and the page does not scroll horizontally at phone widths.
- **Accessibility:** semantic sections and tables, descriptive `alt` text on every result and news image, a short written summary under each news image, visible keyboard focus, labelled controls, an enlarged-image dialog that closes with Esc, and a carousel that pauses on hover, focus or touch and can be paused with a button. Auto-rotation is off for visitors who prefer reduced motion.
- **Results are data, not scraped content.** Scores are entered as structured records instead of being read from Instagram posts. Match graphics are free-form images and captions are inconsistent, so structured records are more reliable, and scraping would also go against Instagram's terms.

## Roadmap

**Phase 1, static site (current).** Team info, venue, social links, navigation bar, Balón de Oro ceremony, Wrapped 2026, club news, league and friendly results, a goals-and-assists table for the KM 0 squad, feedback form.

**Phase 2, more content.**
- Match dates and opponents for every result.
- Fully automatic image sync (a scheduled GitHub Action reading the Drive folder) so the site updates without anyone's computer.
- Full squad page with photos, positions and shirt numbers.
- News fed automatically from the club's Instagram (posts, reels and memes) through the official API for professional accounts, replacing the manual `NOTICIAS` list (tokens expire roughly every 60 days and need refreshing).

**Phase 3, data.**
- Richer individual statistics: appearances, goals and assists per match, per-player pages and trends. Today the table only holds season totals.
- League standings.
- An admin area to record matches and events, backed by a relational database.
- A small analytics pipeline over the match data: scheduled ingestion, a dimensional model (matches, players, seasons, events), data quality tests and a dashboard.

## Content and privacy

The crest, photos, news graphics, award graphics, Wrapped graphics and result graphics belong to Fundación MAC CF. Some award graphics use edited photos from public events and are meant as jokes between friends. The ceremony music is supplied by the club and may be protected by copyright. The Wrapped music (`audio/berrydeep-80s-retro-wave.mp3`) is intended to be royalty-free; keep its license or credit with the file. The "technical difficulties" images are stills from a TV series and are not owned by the club, so consider replacing them with original graphics if the site becomes public or commercial. Player names (the statistics table shows full names) and photos should only be published with the players' consent, and the repository should not contain phone numbers or other personal data. Responses to the feedback form are stored in a private Google Sheet and are not part of this repository.

## License

The code license has not been chosen yet. Until one is added, all rights are reserved. The crest, photos, news graphics and result graphics are not covered by any code license.

## Links

- Instagram: [@fmac_fc](https://www.instagram.com/fmac_fc)
- Facebook: [Fundación MAC CF](https://www.facebook.com/share/1Jzns3B9dS/)
