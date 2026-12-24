# shaarhq.com

A gate that opens onto the shaarhq.com logo. Static files, served by GitHub Pages from the root of `main`.

- `index.html`: the page, with the logo inline as a fallback when WebGL is missing
- `gate.js`: built file, do not edit
- `src/gate.js`: the scene (Three.js)
- `logo.svg`, `logo-light.svg`, `favicon.svg`: the logo
- `notify-hub/`: the Notify Hub page, https://shaarhq.com/notify-hub/ (Bricolage Grotesque, SIL Open Font License)

To change the gate, edit `src/gate.js`, then run `npm install` and `npm run build`.

The wordmark is outlined from Rubik Medium (SIL Open Font License).
