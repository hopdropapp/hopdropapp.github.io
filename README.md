# Hopdrop site

Static pages for Hopdrop, served free by GitHub Pages at https://hopdropapp.github.io. No backend, no analytics. The only request off the site is to GitHub's public API, for the newest releases.

- `/` home page with download links
- `/t#<ticket>` invite links, e.g. `https://hopdropapp.github.io/t#…`. The QR code in the app is this same link. Everything after `#` stays in the browser and never reaches GitHub.
- `/.well-known/` files that let iOS, macOS and Android open invite links straight in the app
- `shots/` screenshots of the macOS app for the home page, taken from a Debug build's demo devices and saved as WebP (1600 px wide for the top one, 1200 px for the rest). The "Prototype" buttons a Debug build shows in demo mode were hidden for these shots; the released app has none.

## How an invite link opens

| Their device | Hopdrop installed | What happens |
| --- | --- | --- |
| iPhone, iPad, Mac | yes | The system opens Hopdrop directly (Universal Links). This page is never shown. |
| Android | yes | The system opens Hopdrop directly (App Links). |
| Windows | yes | This page opens, and **Open in Hopdrop** hands the ticket to `hopdrop://t/<ticket>`. |
| Any | no | This page opens with download links. After installing, tap **Open in Hopdrop**. |
| In-app browsers (WeChat and others) | either | They block app links, so the page asks to open in a real browser or copy the link. |

The link can also be pasted into Hopdrop's receive box.

## Download links

Each platform has its own version and tags in [hopdropapp/hopdrop](https://github.com/hopdropapp/hopdrop/releases) (`windows-v0.1.0`, `macos-v…`), so GitHub's single "latest release" can be either one. `site.js` asks the GitHub API for the releases and, per platform, picks the highest `windows-v*` / `macos-v*` that is neither a draft nor a pre-release:

| Platform | Main button | Also offered |
| --- | --- | --- |
| Windows | `Hopdrop-Windows-<version>-x64-setup.exe` | `…-arm64-setup.exe` for ARM (Snapdragon) PCs. On an ARM PC whose browser says so (Edge, Chrome), the two swap. |
| macOS | the release's `.dmg`, or `Hopdrop-<version>-macos.zip` if it has none | |

A platform with no release yet shows "Coming soon". If GitHub doesn't answer (it allows 60 requests an hour per visitor's address; answers are kept for 10 minutes in the tab), the buttons link to all releases. The visitor's own platform comes first.

The other platforms are filled in by hand in `DOWNLOADS` in `site.js` once they ship.

## Before the first app release

1. `site.js`: fill `DOWNLOADS` with the store URLs as iPhone, Android and Linux ship.
2. `.well-known/apple-app-site-association`: replace `TEAMID` with the Apple Developer Team ID and set the real bundle IDs. In Xcode add the Associated Domains capability with `applinks:hopdropapp.github.io`.
3. `.well-known/assetlinks.json`: set the Android package name and the SHA-256 fingerprint of the release signing certificate (from Play Console, App integrity). Add an `intent-filter` with `android:autoVerify="true"` for `https://hopdropapp.github.io/t`.

`.nojekyll` must stay: without it GitHub Pages skips the `.well-known` folder.

## Why an organization site

Universal Links and App Links read `/.well-known/` at the root of the host. A project site (`user.github.io/repo`) has no root, so this repo must be the organization's own `<org>.github.io` repository.

## Changing the address later

Invite links are single-use and expire in minutes, so moving to a custom domain later only needs an app update with the new associated domain, plus a `CNAME` file here.
