# Thendral Organics – Front-end Developer JRBA

A responsive organic grocery product page built with plain HTML, CSS and JavaScript.

## Student details
- Name: Roshaun Paul M
- Register number: 1228
- College: Karunya Institute of Technology and Sciences
- College code: **Add the exact college code supplied by your placement officer.**

## Features
- Responsive mobile-first layout (1 / 2 / 4 product columns)
- Products loaded from `data/products.json` using `fetch` and `async/await`
- Case-insensitive search and category filters
- Indian Rupee price formatting
- Out-of-stock labels and disabled buttons
- Accessible labels, alt text, live result count and keyboard focus styles
- Shopping cart with quantity and total calculation

## Project structure
```text
jrba-frontend-1228/
├── index.html
├── css/style.css
├── js/app.js
├── js/cart.js
├── data/products.json
├── README.md
└── BUGS.md
```

## Run locally
1. Open this folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Do not open the HTML file directly with `file://`; the product JSON uses `fetch()`.

## GitHub Pages
1. Push this repository to GitHub as a **public** repository named exactly `jrba-frontend-1228`.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. After deployment, your site URL should be:
   `https://YOUR-GITHUB-USERNAME.github.io/jrba-frontend-1228/`
5. Replace the placeholder live URL with the actual working URL before submission.

## Suggested Git workflow
Commit your work in small steps. For Task 4, preserve the starter buggy cart file in its own commit before applying the six individual fixes. See `ASSESSMENT_NOTES.md` for a suggested sequence.

## Important
This ZIP contains the website source and editable submission templates. You must personally test the website, capture the required screenshots, run Lighthouse, record your demo, complete the AI log honestly, publish it to your own GitHub account, and submit the Google Form. No GitHub or Google Drive upload is performed by this ZIP.
