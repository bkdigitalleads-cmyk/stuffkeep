# StuffKeep change log

Newest first. One entry per commit: date, version/build, what changed and why.

- 2026-12-30: the microphone permission line comes out of the app (branch claude/no-microphone-line, pull request, NOT merged; app.json version and build number unchanged at 1.1.4 build 14, so raise the build number to 15 or higher before merging; this changes app.json, so merging starts a build unless the merge commit carries `[eas skip]`). For the next version, not a release of its own.
  - Why: every build carried "Allow StuffKeep to access your microphone" (NSMicrophoneUsageDescription) in its Info.plist, though the app never records sound. The expo-camera and expo-image-picker plugins add that line unless told not to. Found when the builds made on Brian's Mac were checked on Dec 28 and 29. A permission line the app has no use for is best left out.
  - What changed: app.json only. `microphonePermission: false` on the expo-camera and expo-image-picker plugins. Photos are taken as pictures only (`mediaTypes: ['images']`), and nothing in src/ asks for the microphone or records video.
  - Checked: `npx expo config --type introspect` no longer shows NSMicrophoneUsageDescription; the camera, photo library and Face ID lines are word for word as before; `ios.entitlements` is still `{}`. npx tsc --noEmit clean.
  - Not run in the simulator or on a phone. One look on the phone once it is in a build: take a photo with the camera and choose one from the library. Inventory Tracker has had the same setting from its first build and takes photos on Brian's phone.
- 2026-12-28: Version 1.1.4 build 14 (from 1.1.3 build 13; branch claude/notes-keyboard-photos-upgrade-page, pull request, NOT merged). Four fixes from the simulator sweep. The fixes were made and tried in the iPhone simulator on Dec 26 and 27 (scratch copies on Brian's Mac, the patches in ~/AppSim/shots) and are applied here unchanged.
  - Keyboard: the Notes box on the item form was covered by the keyboard. The page now moves above it and follows the typing (`automaticallyAdjustKeyboardInsets`, the old KeyboardAvoidingView off on iOS, the Notes box no longer scrolling inside itself). Seen fixed with nine lines of notes.
  - Photos: the red ✕ deleted a photo for good at once, even when the form was then cancelled. It now only takes the photo off the form; Save deletes it, Cancel leaves it on the item (AUDIT.md item 3).
  - Upgrade page from the form: "More PRO" did nothing until the form was closed, because iOS shows a page only on top of the page that owns it. The form now holds its own copy of the upgrade page (`inForm`), and only the one that was asked for opens (src/state.tsx `showPaywallInForm`).
  - Face ID lock: leaving the app with the lock on wiped a half-typed item. The open form is now kept in memory while locked and put back after unlocking; Save, Cancel and Delete clear it (AUDIT.md item 2).
  - app.json: version 1.1.4, ios.buildNumber 14. src/purchases.ts untouched.
  - This build is to be made on Brian's Mac, not in Expo's cloud: `eas build --platform ios --local` with Xcode 26.6, from a fresh clone of this branch, then `eas submit`. When the pull request is merged after that, the merge commit message must carry `[eas skip]`, or the EAS workflow builds the same number a second time and the upload fails.
  - The extra App Store listings for this version are entered in App Store Connect, not here (claude/keyword-review-dec28.md in the project).
  - Noticed, not changed (from the sweep): a photo added to a saved item stays after Cancel; the insurance PDF shows only one photo of each item.
  - Checked: npx tsc --noEmit passes with no errors. The repo has no unit tests.

- 2026-11-03: Website only, no app build (app.json still 1.1.3 build 13). Support address on the website changed from the personal Gmail to bkdigitalleads@gmail.com in docs/index.html, docs/privacy.html. App source, app.json and store/ untouched; the in-app support address changes in the next release.
  - Checked: .eas/workflows/deploy.yml only runs on pushes to main that touch app.json, eas.json, package*.json, App.tsx, index.ts, src/ or assets/, so this commit (website files and NOTES.md only) starts no EAS build or submit. git grep shows no brianwkershner left in the changed files.
- 2026-10-15: Added CLAUDE.md, AUDIT.md (read-only bug check from Cowork) and this log. No app code changed. Live version 1.1.3 build 13.
