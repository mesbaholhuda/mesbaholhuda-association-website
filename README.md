# Mesbaholhuda Association Incorporated Website

This repo contains a lightweight static website that is ready to host on GitHub
Pages for Mesbaholhuda Association Incorporated.

## What to customise

Edit [`site-data.js`](/Users/abbas/Documents/New%20project%202/site-data.js) to
update the organisation details:

- organisation name
- mission statement
- support email
- location
- programs and services

If you need stronger compliance for Apple or Google review, add:

- physical mailing address
- legal entity name
- ABN or charity registration details
- dedicated support wording for your apps

## Local preview

Run:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish to GitHub Pages

1. Create or confirm the correct GitHub account/repository.
2. Push this repo to GitHub.
3. In GitHub repository settings, enable GitHub Pages from the `main` branch.
4. Point your custom domain if needed.
