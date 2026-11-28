# AV Screen Information — Trello Power-Up

A small Trello Power-Up that adds an **AV Screen Information** section to the back of each card. It provides six multiline text fields and stores their values as **shared card-level Power-Up data**, so board members with access to the card can see and edit the same information.

## Included fields

1. Screen Image from Floor
2. Screen Image from FOH
3. Screen Notes
4. New Text Field 4
5. New Text Field 5
6. New Text Field 6

The last three labels can be renamed in `section.html`. If you rename them, also update their matching labels/IDs only if you change the field identifiers; the stored keys are `custom4`, `custom5`, and `custom6`.

## Project files

- `index.html` — Power-Up connector page
- `client.js` — registers the card-back-section capability
- `section.html` — form shown on each card
- `section.js` — loads and saves the six fields
- `styles.css` — styling
- `assets/icon-gray.svg` — Trello-compatible gray section icon

## Deploy it

This is a static website; no Node server, database, API key, or OAuth token is needed.

### Option A: GitHub Pages

1. Create a GitHub repository, for example `av-screen-information`.
2. Upload the contents of this folder to the repository root (not the enclosing ZIP folder).
3. In the repository, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select the `main` branch and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site. Your connector URL will look like:
   `https://YOUR-USERNAME.github.io/av-screen-information/`
6. Confirm that the URL loads over HTTPS.

### Option B: Netlify

1. Sign in to Netlify.
2. Choose **Add new site → Deploy manually**.
3. Drag the unzipped project folder into the deploy area.
4. Use the HTTPS site URL Netlify gives you as the connector URL.

## Register the Power-Up in Trello

1. Sign in to Trello with an account that is an admin of the target Workspace.
2. Open the [Trello Power-Up admin portal](https://trello.com/apps/admin).
3. Select the Workspace and choose **New** to create a Power-Up.
4. Give it a name such as **AV Screen Information**.
5. Set the **Iframe connector URL** to the deployed `index.html` URL, for example:
   `https://YOUR-USERNAME.github.io/av-screen-information/`
6. Save/create the Power-Up.
7. Open its **Capabilities** settings and enable **Card back section** (`card-back-section`).
8. Save the capability changes.
9. Add/enable the Power-Up for the board you want to use. Depending on your Workspace settings, this may be done from the board's Power-Ups menu or the Workspace Power-Up admin page.
10. Open a card. Look for **AV Screen Information** on the card back.

## How data is stored

The app uses Trello's Power-Up client library:

- `t.get("card", "shared", "avScreenInformation", {})`
- `t.set("card", "shared", "avScreenInformation", formData)`

This is Trello-hosted Power-Up data attached to each card, not a separate external database. It is shared with people who can access the card. Trello documents a 4,096-character limit for each scope/visibility data object. The six fields each have a 1,200-character browser limit, so avoid filling every field to its maximum simultaneously.

## Important notes

- This project does not upload or store image files. The “Screen Image…” fields are text areas where you can enter filenames, links, references, or notes. To attach an actual image, use Trello's normal attachment feature.
- Shared data is visible to everyone who can read the card (including anyone who can view a public board). Do not put passwords, API keys, or confidential credentials in these fields.
- Trello shared plugin data is not a collaborative rich-text editor. If two people edit and save at the same time, the later write can overwrite the earlier one. Coordinate simultaneous edits.
- The project is not installed into your Trello account by generating this ZIP. You must host it over HTTPS and register it as described above.
- If the section does not appear, check that the Power-Up is enabled on the board and that the `card-back-section` capability is enabled in the Power-Up admin portal.

## Local preview

You can open `section.html` in a browser to inspect the layout, but saving/loading requires it to be running inside a Trello Power-Up iframe. A local static preview outside Trello will not have the Trello client context.
