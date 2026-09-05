# Burger Lab

Burger Lab is a responsive frontend project for a fictional burger restaurant. Its main interaction is a custom meal builder that lets visitors select a burger, extras, a side, a drink, and quantity while seeing the order price update immediately.

## Live Demo

[burger-lab-theta.vercel.app](https://burger-lab-theta.vercel.app)

## Features

- Responsive restaurant landing page
- Product-focused menu cards
- Interactive meal builder
- Burger, extra, side, and drink selection
- Quantity controls
- Dynamic unit and total pricing
- Live order summary
- Input validation before checkout
- Pre-filled WhatsApp ordering flow
- Accessible labels and semantic form controls

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6)
- DOM APIs
- Responsive CSS
- Vercel

## How the Meal Builder Works

The application keeps the current meal configuration in a small client-side state object. Every selection recalculates the unit price and total, then updates the visible order summary. When the order is complete, the selected options are encoded into a WhatsApp message for the customer to review and send.

This is a frontend demonstration. It does not process payments, create server-side orders, or persist restaurant data.

## Run Locally

No build step is required. Clone the repository and open `index.html` in a browser, or serve the directory with any static web server.

```bash
git clone https://github.com/manarmohamad-dev/burger-lab.git
cd burger-lab
```

## Project Structure

```text
burger-lab/
├── images/       # Restaurant and menu assets
├── index.html    # Page structure and meal-builder form
├── style.css     # Layout, visual system, and responsive styles
└── script.js     # Builder state, pricing, validation, and WhatsApp flow
```

## Verification

The project currently has no automated test suite. The meal builder, calculations, WhatsApp message generation, and responsive layouts are verified manually in the browser.
