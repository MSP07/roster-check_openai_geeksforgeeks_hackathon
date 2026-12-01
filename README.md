# Roster Check

Find identifier collisions before importing an edited exam roster.

## Run

Open `index.html` locally in Chrome or Edge. Run `node --test` with Node 22 or newer. The demo requires no package installation.

## Try it

Choose the identifier header, paste CSV text or load two local files, then check the result. Matching uses exact strings. Names and row order can change independently. Missing, added, blank or duplicated identifiers require review. Record numbers include the header. A green result verifies identifier membership and uniqueness only. All processing stays in the browser.

## Workshop history

This is a new prototype. The main branch contains the starting scaffold. The open implementation PR contains the runnable app. The baseline test checks the scaffold, then behavior tests describe the new capability. See [architecture](docs/architecture.svg).


## Next.js interactive presentation

Run npm install, then npm run dev and open the local address printed by Next.js. The presentation links to the full workspace. Run npm run build to create a standalone static site for a web server.
