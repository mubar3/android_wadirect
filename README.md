# WhatsApp Redirect (WA Direct)

A lightweight, cross-platform **Ionic + Angular** mobile and web app for generating and opening direct WhatsApp (`https://wa.me/...`) links without saving phone numbers to your contacts.

## Features

- **Direct WhatsApp Chat**: Open a WhatsApp conversation immediately from any phone number.
- **Link Generator**: Convert local or international numbers (e.g., `082xxx`, `+62xxx`) into clean `https://wa.me/` links.
- **Custom Country Code**: Defaults to Indonesia (`62`), editable for any country code.
- **Remembers Your Input**: The country code and last number are restored when the app is reopened.
- **Saved Numbers**: Save numbers with a name, then open or copy their WhatsApp link from the list. Data stays on the device.
- **One-Tap Copy**: Copy the generated link directly to your clipboard with toast feedback.
- **Responsive UI**: Clean layout that adapts smoothly across mobile, tablet, and desktop screens.

## Tech Stack

- [Ionic Framework](https://ionicframework.com/) (`@ionic/angular` 6)
- [Angular](https://angular.io/) 15 & Angular CDK (`@angular/cdk/clipboard`)
- [Capacitor](https://capacitorjs.com/) / [Cordova](https://cordova.apache.org/) (Android target)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended) and npm
- [Ionic CLI](https://ionicframework.com/docs/cli) (only needed for Android builds)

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

## Build Android APK

This project builds its Android app with **Cordova** (`cordova-android` 10).

### Requirements

- JDK 8 or 11
- [Android Studio](https://developer.android.com/studio) / Android SDK with **Platform 30** and **Build Tools 30.0.3**
- [Gradle](https://gradle.org/install/) available in `PATH`
- `ANDROID_HOME` and `JAVA_HOME` environment variables set
- Ionic and Cordova CLI:

```bash
npm install -g @ionic/cli cordova
```

### 1. Add the Android Platform

`platforms/` and `plugins/` are not committed, so run this once after cloning:

```bash
ionic cordova platform add android

# Check that the JDK, Android SDK, and Gradle are detected
ionic cordova requirements android
```

### 2. Build a Debug APK

```bash
ionic cordova build android

# Same, with the optimized production web build
ionic cordova build android --prod
```

Output: `platforms/android/app/build/outputs/apk/debug/app-debug.apk`

### 3. Run on a Device or Emulator

```bash
# Connected device (USB debugging enabled)
ionic cordova run android --device

# Emulator
ionic cordova emulate android

# Live reload during development
ionic cordova run android --device --livereload --external
```

### 4. Build a Signed Release

Create a keystore once. Keep it outside the repository and back it up; never commit it.

```bash
keytool -genkey -v -keystore ../wadirect.keystore -alias wadirect -keyalg RSA -keysize 2048 -validity 10000
```

Release builds produce an AAB (for Google Play) by default. Use `--packageType=apk` to get an APK:

```bash
# Signed APK
ionic cordova build android --prod --release -- -- --packageType=apk --keystore=../wadirect.keystore --alias=wadirect --storePassword=<store-password> --password=<key-password>

# Signed AAB (Google Play)
ionic cordova build android --prod --release -- -- --packageType=bundle --keystore=../wadirect.keystore --alias=wadirect --storePassword=<store-password> --password=<key-password>
```

Output:

- APK: `platforms/android/app/build/outputs/apk/release/app-release.apk`
- AAB: `platforms/android/app/build/outputs/bundle/release/app-release.aab`

### Other Useful Commands

```bash
# Regenerate icons and splash screens from resources/
ionic cordova resources android

# List installed plugins
ionic cordova plugin ls

# Reset the Android platform if the build is broken
ionic cordova platform rm android
ionic cordova platform add android

# Install an APK on a connected device
adb install -r platforms/android/app/build/outputs/apk/debug/app-debug.apk
```

## Project Structure

```text
src/
├── app/
│   ├── services/      # Local storage (last input & saved numbers)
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
