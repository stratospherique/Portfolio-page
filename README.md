# Ahmed Mahfoudh — Portfolio

One-page portfolio for Ahmed Mahfoudh, Senior Ruby on Rails Developer and Team
Lead. Built with React, styled-components and SASS, deployed on Netlify.

## What it shows

- Hero with the current role, location and relocation availability.
- Three selected engineering case studies (anonymized, NDA-safe) with inline
  SVG architecture diagrams.
- Skills matrix grouped by domain.
- Contact form backed by Netlify Forms.

## Run locally

```sh
npm install
npm start
```

Node 20 or newer. Build with `npm run build`, test with `npm test`.

## Deploy

Netlify builds `npm run build` and publishes `build/`. The contact form is a
Netlify Form named `contact`; the hidden form in `public/index.html` is required
so Netlify detects it at deploy time. Add an email notification under
Site configuration → Forms after the first deploy.

## Resume

Drop the PDF at `public/resume/Ahmed_Mahfoudh_Resume.pdf`. Both "Download
Senior CV" buttons point there.

## Author

Ahmed Mahfoudh

- [GitHub](https://github.com/stratospherique)
- [LinkedIn](https://www.linkedin.com/in/ahmed-mahfoudh/)
- [Email](mailto:ahmed.mahfoudh1991@gmail.com)
