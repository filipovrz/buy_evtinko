# CHECKPOINT — Buy Software

**Проект:** buy-software.evtinko-bg.com  
**Марка:** Auctions Evtinko Ltd.  
**Дата:** 16 декември 2026, ~08:15 (Europe/Sofia, UTC+2)

---

## Статус: i18n account hotfix + Coming Soon / EUR / SMTP live

### Превод (активен проблем → hotfix)
- Симптом: `/account` беше хардкоднат на BG, докато Header/Footer следват `evtinko_locale` (EN) → смесен UI.
- Локално (source): account + orders/downloads/wishlist/profile/password ползват `getServerDictionary` / `useI18n`.
- Live hotfix (без нов ZIP): `FIX-I18N-ACCOUNT.sh`
  - пише `/public/i18n-account-fix.js`
  - inject в Footer/layout chunks
  - string-patch на compiled `account/**/page.js` (BG→EN за SSR)
- SSH на Coolice:
  ```bash
  cd ~/domains/buy-software.evtinko-bg.com/public_html
  # качи FIX-I18N-ACCOUNT.sh от deploy/host/ (или paste съдържанието)
  bash FIX-I18N-ACCOUNT.sh
  ```

### Вече на живо
- Порт: **3018** · `bash RESTART.sh`
- Coming Soon: OFF (DB) + countdown от admin
- SMTP: `buy@evtinko-bg.com` / nodemailer 7.0.13
- EUR only
- Админ: `admin@evtinko-bg.com` / `bcaYKxYVDnZMhwOy6kGa9AA9`

### Портове / URL
- https://buy-software.evtinko-bg.com  
- https://buy-software.evtinko-bg.com/api/health  
- https://buy-software.evtinko-bg.com/account  
- https://buy-software.evtinko-bg.com/admin/settings  

### ZIP (само ако трябва пълен redeploy)
- `G:\Projects\sell_app-HOST\buy-software-public_html.zip`
- Правило: промени по хоста през SSH; нов ZIP само ако няма друг начин
