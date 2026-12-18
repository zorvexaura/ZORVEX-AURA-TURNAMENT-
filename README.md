# ZORVEX AURA – Tournament App

Ek hi Android APK me teen panel: **Player**, **Staff**, **Admin**.

- `src/` – HTML source (index = role launcher, player, staff, admin)
- `scripts/build-web.mjs` – build ke time har inline JS ko obfuscate karta hai
- `.github/workflows/build-apk.yml` – GitHub Actions se APK banata hai

## APK kaise milega
1. Code `main` branch par push hote hi build chalu hota hai (ya Actions → *Build APK* → *Run workflow*).
2. 5–8 minute baad **Releases → ZORVEX AURA APK (latest)** se `ZORVEX-AURA.apk` download karo.

## Admin login
Email: `d89862403@gmail.com` (pehle se bhara hua). Password Firebase Authentication me is email ke liye set karo
(ya pehli baar Admin screen par "setup" se banao).

> Repo ko **Private** rakho, warna `src/` ka source sab dekh sakte hain. Asli security Firebase Rules se aati hai.
