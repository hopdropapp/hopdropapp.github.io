# Hopdrop site

Static pages for Hopdrop, served free by GitHub Pages at https://hopdrop-to-you.github.io. No backend, no analytics, no third-party requests.

- `/` home page with download links
- `/t#<ticket>` invite links, e.g. `https://hopdrop-to-you.github.io/t#…`. The QR code in the app is this same link. Everything after `#` stays in the browser and never reaches GitHub.
- `/.well-known/` files that let iOS, macOS and Android open invite links straight in the app

## How an invite link opens

| Their device | Hopdrop installed | What happens |
| --- | --- | --- |
| iPhone, iPad, Mac | yes | The system opens Hopdrop directly (Universal Links). This page is never shown. |
| Android | yes | The system opens Hopdrop directly (App Links). |
| Windows | yes | This page opens, and **Open in Hopdrop** hands the ticket to `hopdrop://t/<ticket>`. |
| Any | no | This page opens with download links. After installing, tap **Open in Hopdrop**. |
| In-app browsers (WeChat and others) | either | They block app links, so the page asks to open in a real browser or copy the link. |

The link can also be pasted into Hopdrop's receive box.

## Before the first app release

1. `site.js`: fill `DOWNLOADS` with the store and release URLs.
2. `.well-known/apple-app-site-association`: replace `TEAMID` with the Apple Developer Team ID and set the real bundle IDs. In Xcode add the Associated Domains capability with `applinks:hopdrop-to-you.github.io`.
3. `.well-known/assetlinks.json`: set the Android package name and the SHA-256 fingerprint of the release signing certificate (from Play Console, App integrity). Add an `intent-filter` with `android:autoVerify="true"` for `https://hopdrop-to-you.github.io/t`.
4. Windows: the installer registers the `hopdrop://` protocol.

`.nojekyll` must stay: without it GitHub Pages skips the `.well-known` folder.

## Why an organization site

Universal Links and App Links read `/.well-known/` at the root of the host. A project site (`user.github.io/repo`) has no root, so this repo must be the organization's own `<org>.github.io` repository.

## Changing the address later

Invite links are single-use and expire in minutes, so moving to a custom domain later only needs an app update with the new associated domain, plus a `CNAME` file here.
