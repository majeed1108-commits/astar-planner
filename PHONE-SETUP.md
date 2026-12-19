# Put A* Coach on your phone (free)

Your phone can only install the app from a web address (https). The free way is to host the folder on GitHub Pages, then use "Add to Home Screen". Once installed, the app works with no internet.

Your ratings, answers and plan stay on your phone. Nothing is uploaded. The app itself will be public to anyone who has the link, but it contains no personal data.

Already set up: the app is live at https://majeed1108-commits.github.io/astar-planner/ , so you can skip to step 2. Step 1 is only for hosting your own copy.

## 1. Host it on GitHub Pages (about 5 minutes, one time)
1. Unzip `astar-planner-app.zip` on your computer.
2. Go to https://github.com/new. Name the repository `astar-planner`, choose **Public** (free Pages needs a public repo), and click **Create repository**.
3. On the new repo page, click **uploading an existing file**. Drag in everything from the unzipped folder: `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll` and the `css`, `js`, `icons` and `tests` folders. Click **Commit changes**.
4. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder **/ (root)**. Click **Save**.
5. Wait 1 to 2 minutes. Your app will be at `https://YOUR-GITHUB-USERNAME.github.io/astar-planner/`

Alternative with no GitHub: make a free account at https://app.netlify.com, open https://app.netlify.com/drop and drag the unzipped folder onto the page. It gives you an https link.

## 2. Install it on your phone
Open the link once while you have internet, so the app can save itself to your phone.

**iPhone (must use Safari):** tap the **Share** button (square with an arrow) → **Add to Home Screen** → **Add**.

**Android (Chrome):** tap the **⋮** menu → **Install app** (or **Add to Home screen**) → **Install**.

The A* icon appears on your home screen and opens full screen, like any other app. Turn on airplane mode and open it to check it works offline.

**Installed it before version 3.3?** The new screens and back-button behaviour arrive on their own with the update, so you don't need to do anything. Phones only read the icon settings (status bar colour, long-press shortcuts) when the app is installed. Reinstalling is optional, and if you do it, **back up first**: on an iPhone, removing a home-screen app also deletes its saved progress. Go to **Settings → Download backup**, remove the icon, add it again as above, then use **Settings → Restore from file** with the backup.

## 3. Updating the app later
1. Change the files (for example `index.html`).
2. In `sw.js`, change `VERSION` (for example from `"astar-v5.4"` to `"astar-v5.5"`) every time. This tells phones to download the new version.
3. Upload the changed files to the GitHub repo again.
4. Open the app on your phone with internet on, then close and reopen it.

Your progress is kept through updates, including the move to version 3. The app also keeps a snapshot of your data each day (the last 5 days), which you can restore in **Settings**. To be extra safe, use **Settings → Download backup** now and then and keep the file somewhere other than your phone.

## Same progress on your laptop and phone (sync)

1. On your laptop, open the app, go to **Settings → Sync between devices**.
2. Press **Make a sync key on GitHub**. Sign in, leave only the **gist** box ticked, set **Expiration** to **No expiration**, press **Generate token** and copy it.
3. Paste it into the app and press **Turn on sync**. A QR code appears.
4. On your phone, point the camera at the QR code and open the link. The phone joins, and progress from both devices is merged (nothing is overwritten).

From then on the app syncs when it opens, a few seconds after each change, and every couple of minutes while it's on screen. It still works offline and catches up when you're back online. Your data lives in a private Gist on your own GitHub account. The key is kept only on your devices and is never put in backups.
