# RN Team Boilerplate

This repository is a **versioned internal team boilerplate** for React Native CLI (TypeScript). It is **publicly available on GitHub** and intended to be used to start new projects—not as a production app. After creating a project from it, rename the app and set your own Android `applicationId` and iOS bundle identifier (see [Project initialization](#project-initialization)).

## Creating a new project from this boilerplate

Replace `YOUR_ORG/rn-team-boilerplate` with the actual GitHub org/repo (e.g. `mycompany/rn-team-boilerplate`).

**Option 1 – One-off copy (no git history, recommended)**  
Creates a new folder with the boilerplate files and no `.git`:

```bash
npx degit YOUR_ORG/rn-team-boilerplate my-new-app
cd my-new-app
npm install
```

Then follow [Project initialization](#project-initialization) (rename app, set env, run).

**Option 2 – Clone then re-init**  
If you prefer a full clone and want to start fresh history for the new app:

```bash
git clone https://github.com/YOUR_ORG/rn-team-boilerplate.git my-new-app
cd my-new-app
rm -rf .git
git init
npm install
```

Then follow [Project initialization](#project-initialization).

**Option 3 – GitHub “Use this template”**  
On GitHub, click **Use this template** → **Create a new repository**, then clone your new repo and run `npm install` and [Project initialization](#project-initialization). To use this, the repo must be a [template repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository) (repo Settings → check “Template repository”).

## Tech stack

- React Native CLI (TypeScript)
- React Navigation (native stack)
- Theming (light/dark, semantic tokens)
- Zustand (global state)
- Axios (API client with normalized errors)
- react-native-config (env)
- ESLint, Prettier, Husky, Jest scaffold

## Folder structure

```
src/
├── app/                 # App shell: providers, error boundary, toast
├── features/            # Feature modules (home, auth, …)
├── components/          # Shared UI primitives (Screen, AppText, AppButton, AppInput)
├── navigation/          # Root navigator, Auth/Main stacks, types
├── theme/               # Light/dark themes, ThemeProvider, useTheme
├── services/            # API client, permissions placeholder
├── store/               # Zustand store
├── hooks/               # Shared hooks
├── utils/               # Logger, etc.
├── constants/           # App-wide constants
├── types/               # Shared types
├── config/             # Env config
└── assets/              # Images, fonts
```

## Rules

### Feature-based architecture

- Each **feature** under `src/features/<name>` contains: `screens/`, `components/`, `hooks/`, `services/`, `types.ts`.
- **Features must not import from other features.** They may only use shared layers: `@components`, `@hooks`, `@utils`, `@services`, `@theme`, `@constants`, `@types`, `@navigation`, `@store`.

### Absolute imports

- Use path aliases: `@app`, `@features`, `@components`, `@theme`, `@navigation`, `@services`, `@store`, `@hooks`, `@utils`, `@constants`, `@types`, `@config`.
- **Do not use relative imports that go up more than one directory** (e.g. avoid `../../utils`). Use `@utils/logger` instead.

### Theming

- **No hardcoded design tokens.** All colors, spacing, font sizes, and border radius must come from the theme via `useTheme()`.
- Inline styles are allowed only for structural layout (e.g. `flex: 1`); use theme tokens for colors, spacing, typography, radius.
- Prefer centralized `StyleSheet` usage.

### Dependency philosophy

- Dependencies are **locked** (no `^` or `~` in `package.json`) to avoid automatic minor upgrades and keep the boilerplate predictable.

### Upgrade strategy

- **React Native upgrades:** Do them in a dedicated branch. Follow the official upgrade helper and update Android/iOS native code and dependencies as needed. Bump the boilerplate version after testing.

## Project initialization (after cloning)

1. **Rename the app** (app name, bundle id, applicationId) using [react-native-rename](https://github.com/junedomingo/react-native-rename), e.g.:
   ```bash
   npx react-native-rename "MyNewApp" -b com.company.mynewapp
   ```
2. Copy `.env.example` to `.env` and set `API_BASE_URL` (and any other env vars) for your backend.
3. Run `npm install`, then `npm run ios` or `npm run android`.

## Scripts

| Script           | Description                    |
|-----------------|--------------------------------|
| `npm run start` | Start Metro                    |
| `npm run ios`   | Run on iOS simulator           |
| `npm run android` | Run on Android emulator     |
| `npm run lint`  | Run ESLint                     |
| `npm run format` | Format with Prettier          |
| `npm run type-check` | TypeScript check (no emit) |
| `npm run clean-android` | Android clean              |
| `npm run clean-ios` | iOS clean + pod install     |
| `npm run reset-cache` | Metro with reset cache    |
| `npm run prepare` | Husky install (postinstall)  |
| `npm run test`   | Run Jest                       |

## Placeholders

- **Android** `applicationId` and **iOS** bundle identifier are set to `com.company.boilerplate`. Change them for each new project (e.g. via `react-native-rename`).
- **Auth stack** is a placeholder (single Login screen). Replace with real auth flow and gate RootNavigator on auth state.
- **QueryClientProvider** and **Zustand store provider** are commented in `AppProviders`; add when you introduce React Query or extra store.
- **Permissions** in `src/services/permissions.ts` are stubs; implement with `react-native-permissions` or platform APIs when needed.

## CI

GitHub Actions runs on pull requests: install deps, lint, and type-check to protect boilerplate quality.

---

**Summary:** Clone this repo to start new apps. Do not use as a production codebase; treat it as an internal product with a clear version and upgrade path.
