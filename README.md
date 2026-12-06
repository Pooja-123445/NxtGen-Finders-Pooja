# GramPulse — Smart Farm Assistant Prototype

A static, mobile-oriented farming assistant demo with dashboard views for weather, crop suggestions, irrigation tips, and government schemes. The prototype also includes a microphone interaction, language selector, and installable web-app manifest.

## Run locally

From the repository root, serve the app directory over localhost:

```bash
python -m http.server 8000 --directory "new new new"
```

Then open <http://localhost:8000> in a browser. Serving over localhost allows the browser to test the service worker; opening the HTML directly as a `file://` URL may prevent that functionality.

## Project files

- `new new new/index.html` — page structure and navigation.
- `new new new/styles.css` — presentation and responsive layout.
- `new new new/app.js` — UI behavior and demo interactions.
- `new new new/data.js` — sample weather, crop, water, and scheme content.
- `new new new/manifest.json` and `new new new/sw.js` — web-app metadata and service worker.
- `AGRITECH-and-RURAL-INNOVATION NEW PPT.pdf` — accompanying presentation.

## Prototype limitations

The weather and agriculture information is local sample data. The microphone, language switching, and assistant responses are simulated in the current JavaScript; they do not provide live speech recognition, translation, or AI-backed answers.

## Soil-aware crop filtering

The crop view now lets users filter the sample recommendations by loamy, clay, sandy, or black soil. This helps visitors compare the existing local sample data without implying that the prototype uses live soil or weather readings.
