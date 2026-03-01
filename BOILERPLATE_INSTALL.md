# Install boilerplate dependencies (latest versions)

Run this **in your new React Native project root** after copying the `src` folder and config files from Uncanny RN Boilerplate.

```bash
npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context axios zustand react-native-config react-native-keyboard-controller
npm install -D babel-plugin-module-resolver eslint-config-prettier
```

**iOS:** Then run:

```bash
cd ios && pod install && cd ..
```

No version numbers = you always get the latest compatible versions.
