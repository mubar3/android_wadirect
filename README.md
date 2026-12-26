# WhatsApp Redirect (WA Direct)

A lightweight, cross-platform **Ionic + Angular** mobile and web app for generating and opening direct WhatsApp (`https://wa.me/...`) links without saving phone numbers to your contacts.

## Features

- **Direct WhatsApp Chat**: Open a WhatsApp conversation immediately from any phone number.
- **Link Generator**: Convert local or international numbers (e.g., `082xxx`, `+62xxx`) into clean `https://wa.me/` links.
- **Custom Country Code**: Defaults to Indonesia (`62`), editable for any country code.
- **One-Tap Copy**: Copy the generated link directly to your clipboard with toast feedback.
- **Responsive UI**: Clean layout that adapts smoothly across mobile, tablet, and desktop screens.

## Tech Stack

- [Ionic Framework](https://ionicframework.com/) (`@ionic/angular` 6)
- [Angular](https://angular.io/) 15 & Angular CDK (`@angular/cdk/clipboard`)
- [Capacitor](https://capacitorjs.com/) / [Cordova](https://cordova.apache.org/) (Android target)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended) and npm
- [Ionic CLI](https://ionicframework.com/docs/cli) (optional, for native builds)

### Installation

```bash
git clone <repository-url>
cd android_wadirect
npm install
```

### Run Locally

```bash
npm start
```

The app will be available at `http://localhost:4200/`.

### Build & Lint

```bash
# Production build
npm run build

# Run linter
npm run lint

# Run unit tests
npm test
```

## Project Structure

```text
src/
├── app/
│   ├── tab1/          # Main WhatsApp Redirect converter & quick actions
│   ├── tab2/          # About page
│   ├── tabs/          # Bottom tab navigation
│   └── app.module.ts  # Root Angular module
├── theme/             # Ionic theme variables
└── global.scss        # Global stylesheets
```

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to open an issue or submit a pull request.

## Author

- **MBShop Team** — [MBShop.id](https://mbshop.id)
