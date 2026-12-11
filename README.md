# Christian Ferrer Portfolio

## Deploy on Render

This is configured as a Render Static Site in `render.yaml`.

1. Push this project to a Git repository connected to your Render account.
2. In Render, create a new Blueprint and select that repository. Render will use the build command `npm ci && npm run build` and publish `dist`.

Render provides HTTPS for the deployed site. Apache `.htaccess` settings apply only to the cPanel deployment below.

## Deploy from the cPanel Terminal

```sh
git clone <REPOSITORY_URL> ~/portfolio
cd ~/portfolio
npm ci
npm run build
cp -r dist/. ~/public_html/.
```

## Update the site

```sh
cd ~/portfolio
git pull
npm run build
cp -r dist/. ~/public_html/.
```
