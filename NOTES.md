# StuffKeep change log

Newest first. One entry per commit: date, version/build, what changed and why.

- 2027-01-01: Website only, no app build (app.json still 1.1.4 build 14; branch claude/site-dashes, pull request, merged on Brian's word the same evening). Every em dash on the site pages is gone (docs/index.html docs/privacy.html): each one became a comma, a colon, a full stop or a pair of brackets, and the page titles use a bar before the app name. No sentence changed its meaning; the privacy page says exactly what it said.
  - Why: the Jan 1 health check found the site text still carried em dashes (the rule for text other people read is none).
  - Noticed, not changed: The front page says "StuffKeep Pro unlocks"; the newer apps avoid that word.
  - Checked: no em dash or &mdash; left in the changed pages (script count), the page's structured data still parses, tag counts unchanged, npx tsc --noEmit passes. .eas/workflows/deploy.yml does not list these files, so the merge starts no EAS build.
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
