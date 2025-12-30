# Deploying this portfolio to GitHub Pages

This repo contains a static frontend in the `frontend/` folder and a small Node backend in `backend/`.

The included GitHub Actions workflow will publish the `frontend/` folder to GitHub Pages automatically when you push to the `main` branch.

Steps to publish:

1. Create a new GitHub repository (private or public) and note its URL, e.g. `git@github.com:youruser/portfolio.git`.

2. If this local folder is not a git repo yet, run:

```bash
cd /path/to/portfolio-mohsin
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin git@github.com:YOUR_GITHUB_USERNAME/YOUR_REPO.git
git push -u origin main
```

3. After pushing, GitHub Actions will run the workflow `.github/workflows/deploy-frontend.yml` and publish the `frontend/` folder to the `gh-pages` branch and GitHub Pages site.

4. Wait a minute or two, then visit `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO/` to view the published site.

Notes:
- The workflow uses the built-in `GITHUB_TOKEN` so no extra secrets are required.
- If you prefer a custom domain, configure it in the repository Pages settings and add a `CNAME` file to `frontend/`.
- Make sure you do NOT commit sensitive files like `backend/.env` to the repo. Add `backend/.env` to `.gitignore` if needed.

If you'd like, I can:
- Add a `.gitignore` to exclude `backend/.env`.
- Configure the repo remote and push from here (I cannot push to your GitHub without your credentials), or provide exact commands for your machine.
