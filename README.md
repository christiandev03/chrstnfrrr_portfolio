# Christian B. Ferrer Portfolio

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
