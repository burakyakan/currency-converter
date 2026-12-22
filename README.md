# 🪙 Currency Converter

A clean, multilingual currency converter web application built with vanilla HTML, CSS, and JavaScript. Powered by the Frankfurter API for up-to-date foreign exchange rates across 15 major global currencies.

🔗 **Live Site:** [currency.yakan.dev](https://currency.yakan.dev)

![Currency Converter Preview](preview.png)

## ✨ Features

- **Real-Time Exchange Rates:** Fetches live conversion rates via the [Frankfurter API](https://frankfurter.dev/) across 15 major currencies (`TRY`, `USD`, `EUR`, `GBP`, `CHF`, `JPY`, `CAD`, `AUD`, `CNY`, `HKD`, `SGD`, `INR`, `MXN`, `BRL`, `SAR`).
- **Multi-Language Support (11 Languages):** Instant client-side localization in English, Turkish, Spanish, French, German, Italian, Portuguese, Dutch, Polish, Russian, and Azerbaijani—dynamically translating all UI labels, currency names, disclaimer notices, and locale-formatted timestamps.
- **Adjustable Decimal Precision:** Includes an interactive range slider allowing users to customize output precision from `2` to `5` decimal places.
- **Quick Currency Swap:** One-click swap button to reverse base and quote currencies while resetting stale output values.
- **Native Disclaimer Modal:** Uses the semantic HTML `<dialog>` element to display financial data disclaimers in the selected language.

* **Technical SEO & Social Previews:** Configured with semantic HTML, canonical tags, Open Graph metadata, and an XML sitemap for search engine indexing and rich link previews.

## 🛠️ Tech Stack

- **Core:** HTML, CSS, JavaScript
- **API:** [Frankfurter Exchange Rate API (v2)](https://frankfurter.dev/)
- **Deployment:** Vercel

## 📁 Project Structure

```text
currency-converter/
├── 404.html                  # Custom 404 error page
├── apple-touch-icon.png      # iOS home screen icon
├── favicon.ico               # Application favicon
├── icon-192.png              # PWA icon (192x192)
├── icon-512.png              # PWA icon (512x512)
├── index.html                # Semantic HTML markup, currency selectors, and disclaimer modal
├── LICENSE                   # MIT License file
├── og-image.png              # Social media Open Graph preview image
├── preview.png               # A preview image of the app for GitHub
├── README.md                 # Project documentation
├── robots.txt                # Search engine crawler instructions
├── script.js                 # API fetching, currency conversion, i18n dictionary, and DOM logic
├── site.webmanifest          # Web app manifest for PWA support
├── sitemap.xml               # XML sitemap for search engine indexing
├── style.css                 # Layout, form styling, and responsive design rules
└── vercel.json               # Vercel security headers and CSP configuration
```

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/burakyakan/currency-converter-app.git
   cd currency-converter-app
   ```
2. **Run locally**

   Open `index.html` with a local development server (such as VS Code Live Server) or run:

   ```bash
   npx serve .
   ```

## 📄 License

[MIT License](./LICENSE), © 2026 Burak Yakan - [yakan.dev](https://yakan.dev)

## 🌐 Check Out My Other Projects

- **Personal Portfolio** *(Next.js, TypeScript & Tailwind CSS)* · [GitHub](https://github.com/burakyakan/yakan.dev) | [Live Site](https://yakan.dev/)
- **Kanban Board** *(React, TypeScript & Tailwind CSS)* · [GitHub](https://github.com/burakyakan/kanban-board) | [Live Site](https://kanban.yakan.dev/)
- **E-Commerce Storefront** *(React, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/react-ecommerce-app) | [Live Site](https://biraziburada.yakan.dev/)
- **Typing Test** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/typing-test) | [Live Site](https://typingtest.yakan.dev/)
- **Weather Forecast** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/weather-app) | [Live Site](https://weather.yakan.dev/)

## 🤝 Let's Connect

**[yakan.dev](https://yakan.dev)** • **[GitHub](https://github.com/burakyakan)** • **[LinkedIn](https://linkedin.com/in/burakyakan)** • **[burak@yakan.dev](mailto:burak@yakan.dev)**
