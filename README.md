# ZORVEX AURA ESPORTS – Tournament App

Ek APK, ek login. Role email se decide hota hai:

| Login karne wala | Kya khulta hai |
|---|---|
| `d89862403@gmail.com` | **Admin panel** |
| Jo email Admin ne *Staff Management* me add kiya | **Staff panel** |
| Koi bhi dusra email | **Player (tournament) app** |

## Firebase setup (ek baar)
Project: `zorvex-aura-esports`

1. **Authentication → Sign-in method → Email/Password → Enable.**
2. **Authentication → Users → Add user**: email `d89862403@gmail.com` + apna password.
3. **Realtime Database → Rules**: `database.rules.json` ka poora content paste karke **Publish**.
4. APK me `d89862403@gmail.com` se pehli baar login karo – admin apne aap register ho jata hai.
5. Admin panel → **Staff Management → Add Staff**: staff ka email + password daalo → Save.
   Ab us email/password se login karne par Staff panel khulega.

## Staff
- Add: Admin panel → Staff Management → Add (Firebase me real account banta hai).
- Password bhulne par: staff card ka **Reset Password** (email par link jata hai) ya login screen ka *Forgot password*.
- Deactivate: switch off. Delete: staff entry hat jati hai (phir wo Player ban jata hai; poora account hatana ho to Firebase → Authentication → Users se delete karo).

## APK
`main` par push → GitHub Actions → **Releases → ZORVEX AURA ESPORTS APK (latest)** se `ZORVEX-AURA.apk`.
Build ke time JS obfuscate hota hai (`scripts/build-web.mjs`).

## Security (rules)
- Admin sirf `d89862403@gmail.com` (adminConfig se lock).
- Staff sirf: tournaments, promotions, live stream/chat, support chat, notifications, user ka username/gameUid.
- Player apna balance **badha nahi sakta** (sirf ghata sakta hai: join/withdraw). Balance badhne ke raste: admin, ya valid promo code.
- Deposits/withdrawals/referrals/games: sirf Admin approve/edit karta hai. Transaction history player edit nahi kar sakta.
- Baaki limit: entry fee abhi bhi client se aati hai; poori guarantee ke liye Cloud Functions chahiye.

> Repo **Private** rakho – `src/` me asli source hai.
