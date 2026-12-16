# SAVE — Buy Software

## 2026-12-16 ~08:15 Europe/Sofia — account i18n hotfix

- Source: `src/app/account/**` + dictionaries EN/BG + `public/i18n-account-fix.js`
- Host script: `deploy/host/FIX-I18N-ACCOUNT.sh` (също в `G:\Projects\sell_app-HOST\`)
- Live: Filip трябва да пусне `bash FIX-I18N-ACCOUNT.sh` в `public_html` и hard-refresh `/account`
- Клон: `cursor/sell-app-deploy-coolice-6fed`

## 2026-12-16 ~04:25 Europe/Sofia — deploy пакет (Стъпка 3)

- Клон: `cursor/sell-app-deploy-coolice-6fed`
- ZIP: `G:\Projects\sell_app\deploy\dist\sell_app-HOST.zip`
- Локален smoke: `/api/health` OK; демо поръчка `EV-20261216-4JQU05`
- На живо: **още не** (403; няма SSH ключ за upload)
- След възстановяване: `npm install` (node_modules не се пакетира в ZIP)

## 2026-12-05 — сейф преди преименуване

- Сега: `G:\Projects\sell_app`
- Копие: `G:\_SAFE_ALL_Pgojects_2026-12-05\Pgojects\sell_app`
- Главен индекс: `G:\Projects\SAVE.md`
