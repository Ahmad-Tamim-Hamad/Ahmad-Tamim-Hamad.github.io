# Ahmad Tamim Hamad — portfolio website

A personal website made of plain HTML, CSS, and JavaScript. There is nothing to
install and nothing to build: GitHub Pages serves these files exactly as they are.

## What is in this folder

| File | What it is |
|---|---|
| `index.html` | The whole website: all your text lives here |
| `assets/css/style.css` | Colors, fonts, and layout |
| `assets/js/main.js` | Dark-mode button and menu highlighting |
| `assets/cv/Ahmad_Tamim_Hamad_CV.pdf` | The file behind the "Download CV" button |
| `assets/img/favicon.svg` | The small icon in the browser tab |
| `assets/img/profile.jpg` | Your photo (not included yet, see below) |
| `404.html` | The page visitors see if they follow a broken link |
| `.nojekyll` | Tells GitHub to serve the files as they are |

## 1. Preview it on your computer

```bash
cd portfolio
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser. Press `Ctrl+C` to stop.

## 2. Publish it for free on GitHub Pages

Your GitHub username is `Ahmad-Tamim-Hamad`, so your site address will be
**https://ahmad-tamim-hamad.github.io**

1. Sign in at <https://github.com>, click **+** in the top-right corner, then
   **New repository**.
2. Name the repository exactly `Ahmad-Tamim-Hamad.github.io`. Set it to
   **Public**. Do not add a README, a .gitignore, or a license. Click
   **Create repository**.
3. In your terminal, from inside this folder, run:

   ```bash
   git init -b main
   git add .
   git commit -m "Add portfolio website"
   git remote add origin https://github.com/Ahmad-Tamim-Hamad/Ahmad-Tamim-Hamad.github.io.git
   git push -u origin main
   ```

   If git asks for a password, GitHub needs a personal access token or an SSH
   key instead of your account password. The quickest route is the GitHub CLI:
   run `gh auth login` once, then push again.
4. On GitHub, open the repository, then **Settings**, then **Pages** (in the
   left menu under "Code and automation"). Under "Build and deployment", check
   that **Source** is "Deploy from a branch" and the branch is `main` with
   folder `/ (root)`. Save if you changed anything.
5. Wait up to 10 minutes, then visit https://ahmad-tamim-hamad.github.io

## 3. Update the live site later

After any edit, run these three commands and the site updates in a few minutes:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

## 4. Add your photo

Save a square photo (at least 400 by 400 pixels) as:

```
assets/img/profile.jpg
```

It replaces the "ATH" circle automatically. No code change is needed.

## 5. Replace your CV

Overwrite `assets/cv/Ahmad_Tamim_Hamad_CV.pdf` with your new PDF, keeping the
same file name. The current PDF was compiled from your LaTeX CV without changes,
so it includes your phone number. The website itself does not show your phone
number.

## 6. Edit your content

Open `index.html` in nano. Every section starts with a comment such as
`<!-- ---------- Publications ---------- -->`, so you can search for it
(`Ctrl+W` in nano).

- **Add a publication:** find `TO ADD A PUBLICATION`, copy one whole
  `<li class="pub"> ... </li>` block, paste it above the others, and edit it.
- **Add a project:** find `TO ADD A PROJECT`, copy one
  `<article class="card"> ... </article>` block, and edit it.
- **Add a job:** find `TO ADD A JOB`, copy one
  `<article class="role"> ... </article>` block, and edit it.
- **Change your email or links:** search for `mailto:` or `github.com` and
  update each place it appears (the sidebar and the Contact section).

## 7. Change the colors

Open `assets/css/style.css`. The colors are named at the top of the file. For
example, `--accent` is the teal used for links and buttons. Change it in the
light block (`:root`) and in both dark blocks to recolor the whole site.

## 8. Use your own domain (optional)

If you buy a domain such as `ahmadhamad.com`, open the repository's
**Settings**, then **Pages**, type the domain under "Custom domain", and follow
GitHub's instructions for your domain provider. The site stays free; you pay
only for the domain.
