# TPick Designs website (GitHub + Vercel + editor)

This folder is your whole website. Once it is set up, you change the site at
**yourwebsite.com/admin**, click Publish, and Vercel updates the live site by itself
(usually in about a minute). Claude is not involved.

## What is in here
- `index.template.html`  the website page
- `content.json`         all your text, prices, links and which images go where
- `images/`              your pictures
- `admin/`               the editor (opens at /admin)
- `build.js`, `vercel.json`, `package.json`   tell Vercel how to build the site

## Set up (about 15 minutes, once)

### 1. Put the files on GitHub
1. Make a free account at github.com if you don't have one.
2. Click **+** (top right) > **New repository**. Name it `tpick-site`. Leave it **Private**. Click **Create repository**.
3. On the new repo page click **uploading an existing file**.
4. Unzip this folder on your computer, open it, select **everything inside** (not the zip itself), and drag it into the GitHub page.
   - If GitHub says there are too many files, upload the `images` folder in a second batch.
5. Click **Commit changes**.

### 2. Tell the editor which repository is yours
1. In your repo open `admin` > `config.yml` and click the pencil (edit).
2. Change `YOUR-GITHUB-USERNAME/YOUR-REPO-NAME` to your own, for example `tpickfx/tpick-site`.
3. Click **Commit changes**.

### 3. Put the site on Vercel
1. Go to vercel.com and log in (team `tp-ick-designs`).
2. **Add New** > **Project** > import your `tpick-site` repository.
3. Leave every setting as it is (this folder already contains the settings) and click **Deploy**.
4. When it finishes you get a link like `tpick-site.vercel.app`. That is your live site.
5. Optional: **Settings** > **Domains** to add your own domain.

### 4. Make yourself a key for the editor
1. On GitHub: your profile picture > **Settings** > **Developer settings** > **Personal access tokens** > **Fine-grained tokens** > **Generate new token**.
2. Name it `tpick-editor`. Under **Repository access** choose **Only select repositories** and pick `tpick-site`.
3. Under **Permissions** > **Repository permissions** set **Contents** to **Read and write**.
4. Click **Generate token** and copy it. Keep it private, like a password. You only see it once.

### 5. Use the editor
1. Go to `yourwebsite.com/admin`.
2. Choose to sign in with a **token** and paste your token.
3. Edit things, then click **Save** / **Publish**. Vercel rebuilds the site in about a minute.

## What you can change in the editor
- Turn sections on and off
- Trusted Creators: names, pictures, subscriber counts, handles, links
- Featured Work: thumbnails, titles, clients, video links, creators, views (drag to reorder)
- Shop: PSD names, prices, previews, Patreon links
- Pricing page: price ranges and example thumbnails
- Before and After images and every picture in The Process

## Things to know
- Some thumbnails and client pictures did not come across and show as blank until you upload them in the editor. The editor shows an empty image box for each one.
- Edits are saved to GitHub as normal commits, so you also get a history and can undo.
- Reviews, the FAQ text and the Process chat messages are not in the editor yet. Ask Claude to change those, or edit `index.template.html` on GitHub.
- The password panel (Ctrl+B+7) from the Claude version is turned off here. Use /admin instead.
