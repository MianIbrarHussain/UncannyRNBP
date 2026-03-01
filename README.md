# Uncanny RN Boilerplate

## Overview

This repository is a **team boilerplate** for React Native. It is intended to be used to **start new projects**: you create a fresh React Native app with the official CLI, then bring in only this repo’s **`src`** folder (and a few config files) so that **all other files stay fresh** and you install the **latest** versions of dependencies.

The boilerplate provides:

- **Prebuilt `src` folder** – app shell, features, and shared code
- **Architecture** – feature-based structure, absolute imports, strict TypeScript
- **Components** – Screen, AppText, AppButton, AppInput (theme-driven)
- **Theming** – light/dark themes, semantic tokens, ThemeProvider
- **Navigation** – React Navigation with Auth/Main stacks and theme mapping
- **Store** – Zustand example
- **Services** – API client (axios), env config, permissions placeholder
- **Hooks, utils, constants, types** – shared layers

Everything outside `src` in your new project (e.g. `android/`, `ios/`, Metro config) comes from the official template and stays unchanged except for the config files you copy.

---

## Step-by-step: Create a new project with this boilerplate

Replace `MyNewApp` with your project name. The boilerplate repo URL is `git@github.com:MianIbrarHussain/UncannyRNBP.git`.

### Step 1: Create a new React Native project (TypeScript)

Use the official React Native CLI with the TypeScript template:

```bash
npx react-native init MyNewApp --template react-native-template-typescript
cd MyNewApp
```

This creates a new app with its own `package.json`, `android/`, `ios/`, and default `App.tsx`. All of that stays; we only add `src` and override a few root files.

### Step 2: Copy only the `src` folder (and config files) from this boilerplate

Using `git fetch` and `git checkout` lets you pull **only** the `src` tree (and selected files) from this repo **without cloning it** and **without affecting other files** in your new project.

From your new project root (`MyNewApp`):

```bash
# Add this boilerplate repo as a remote
git remote add boilerplate git@github.com:MianIbrarHussain/UncannyRNBP.git

# Fetch its contents (no merge)
git fetch boilerplate

# Checkout only the paths you need (replace 'main' with 'master' if your default branch is master)
git checkout boilerplate/main -- src App.tsx tsconfig.json babel.config.js .env.example

# Remove the remote so the repo stays clean
git remote remove boilerplate
```

- **Result:** Your project now has this boilerplate’s `src/`, `App.tsx`, `tsconfig.json`, `babel.config.js`, and `.env.example`. All other files (e.g. `android/`, `ios/`, Metro, default config) are unchanged from the template.
- **Optional – clean git history:** If you want a brand-new history with no template commits, run:  
  `rm -rf .git && git init`  
  (Do this only if you are sure you don’t need the initial template commit.)

### Step 3: Install latest versions of dependencies

Install the boilerplate’s **extra** dependencies **without version numbers** so you always get the latest compatible versions:

```bash
npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context axios zustand react-native-config react-native-keyboard-controller
npm install -D babel-plugin-module-resolver eslint-config-prettier
```

**Optional – set all dependency versions to latest in `package.json`:**  
If you want **every** dependency (including the template’s) to resolve to the latest version on install, you can rewrite version ranges to `*` and then run `npm install`. This requires **jq** (install with `brew install jq` on macOS or your system package manager).

```bash
# Backup and rewrite versions to * (requires jq)
jq '.dependencies |= with_entries(.value = "*") | .devDependencies |= with_entries(.value = "*")' package.json > package.json.tmp && mv package.json.tmp package.json
npm install
```

If you don’t use the `jq` step, the template’s locked versions stay; only the boilerplate packages above are installed at latest.

**iOS:** After installing dependencies:

```bash
cd ios && pod install && cd ..
```

---

## One-shot: Combined command example

You can do “create project → copy `src` + config → clean git → install latest deps” in one go. **Replace the placeholders** before running.

```bash
# Replace these
PROJECT_NAME=MyNewApp
BOILERPLATE_REPO=git@github.com:MianIbrarHussain/UncannyRNBP.git
BOILERPLATE_BRANCH=main

# Create new project
npx react-native init "$PROJECT_NAME" --template react-native-template-typescript
cd "$PROJECT_NAME"

# Copy only src and config from boilerplate (no full clone)
git remote add boilerplate "$BOILERPLATE_REPO"
git fetch boilerplate
git checkout "boilerplate/$BOILERPLATE_BRANCH" -- src App.tsx tsconfig.json babel.config.js .env.example
git remote remove boilerplate

# Optional: start with a clean git history
# rm -rf .git && git init

# Install latest boilerplate dependencies
npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context axios zustand react-native-config react-native-keyboard-controller
npm install -D babel-plugin-module-resolver eslint-config-prettier
cd ios && pod install && cd ..
```

**Optional – use `jq` to force all dependencies to latest:**  
After the first `npm install`, if you have **jq** installed and want every dependency at latest:

```bash
jq '.dependencies |= with_entries(.value = "*") | .devDependencies |= with_entries(.value = "*")' package.json > package.json.tmp && mv package.json.tmp package.json
npm install
```

**Using Yarn instead of npm:**  
Replace `npm install` with `yarn add` / `yarn add -D` for the boilerplate packages, and run `yarn` (or `yarn install`) where you would run `npm install`. The `jq` step only changes `package.json`; it works the same with yarn.

**Note:** The `jq` one-liner is optional and requires [jq](https://stedolan.github.io/jq/) to be installed. If you don’t use it, the install commands above still give you the latest versions of the boilerplate dependencies.

---

## Rename the app and bundle ID

After setup, give the new project its own app name and bundle/application ID:

```bash
npx react-native-rename "My App" -b com.company.myapp
```

Replace `"My App"` with the display name and `com.company.myapp` with your bundle ID (e.g. `com.acme.mynewapp`). Run this from the project root so each new project is properly configured.

---

## Getting started (run the project)

From the **project root** (e.g. `MyNewApp`):

1. **Install dependencies** (if you haven’t already):
   ```bash
   npm install
   ```

2. **iOS:**
   ```bash
   npx react-native run-ios
   ```
   (Ensure CocoaPods are installed and run `cd ios && pod install && cd ..` if needed.)

3. **Android:**
   ```bash
   npx react-native run-android
   ```
   (Ensure an emulator is running or a device is connected.)

4. Copy `.env.example` to `.env` and set `API_BASE_URL` (and any other env vars) for your backend.

---

## Best practices

- **Create a new branch for development** (e.g. `git checkout -b develop` or `feature/xyz`) and do not commit directly to `main`.
- **Keep the main branch clean** – use pull requests and merge after review so `main` stays stable and matches this boilerplate’s intended structure.
- **Update dependencies carefully** – when upgrading React Native or other major deps, do it on a branch, test iOS and Android, and update the boilerplate repo if you change patterns (e.g. new required config or `src` layout).

---

## What’s in `src/`

```
src/
├── app/                 # App shell: providers, error boundary, toast
├── features/            # Feature modules (home, auth, …)
├── components/          # Screen, AppText, AppButton, AppInput
├── navigation/          # Root navigator, Auth/Main stacks, types
├── theme/               # Light/dark themes, ThemeProvider, useTheme
├── services/            # API client, permissions placeholder
├── store/               # Zustand store
├── hooks/               # Shared hooks
├── utils/               # Logger, etc.
├── constants/           # App-wide constants
├── types/               # Shared types
├── config/              # Env config
└── assets/              # Images, fonts
```

- **Feature-based architecture:** Features under `src/features/<name>` must not import from other features; use only shared layers (`@components`, `@theme`, `@navigation`, `@store`, `@services`, `@hooks`, `@utils`, `@constants`, `@types`, `@config`).
- **Absolute imports:** Use path aliases (`@app`, `@theme`, etc.); avoid deep relative imports.
- **Theming:** No hardcoded design tokens; use `useTheme()` for colors, spacing, typography, radius.

---

## Optional reference

- [BOILERPLATE_INSTALL.md](BOILERPLATE_INSTALL.md) – Install command only for the boilerplate dependencies (latest versions).
