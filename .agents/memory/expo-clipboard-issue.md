---
name: expo-clipboard incompatibility
description: expo-clipboard causes Metro watcher crash in this Replit environment
---

## Issue

Installing `expo-clipboard` causes Metro to crash with:
`ENOENT: no such file or directory, watch '...expo-clipboard_tmp_XXXX/android/src/main'`

This is a temp-directory watcher issue specific to this environment. The package installs but Metro cannot watch its native directories.

**Why:** Metro's FallbackWatcher tries to watch a temp extraction directory that doesn't exist after install.

**How to apply:** Any time clipboard functionality is needed in an Expo app in this environment — use `Share` from `react-native` instead:
```ts
import { Share } from 'react-native';
await Share.share({ message: text });
```
