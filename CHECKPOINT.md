# CHECKPOINT — Buy Software

**Проект:** buy-software.evtinko-bg.com  
**Марка:** Auctions Evtinko Ltd.  
**Дата:** 16 декември 2026, ~09:15 (Europe/Sofia, UTC+2)  
**Статус:** ПОЧИВКА — live UP; локално синхронизирано със live намерение

---

## Live (Coolice)

- Entry: `./server.js` · порт **3018** · `.htaccess` → `127.0.0.1:3018`
- KEEP-ALIVE cron + `PRISMA_QUERY_ENGINE_LIBRARY` (debian-openssl-1.0.x) — **без npm/npx на хоста**
- SMTP OK · EUR only · Prisma без NO_PRISMA_INIT_ERROR
- Account EN hotfix (chunk string patch) — работи
- **Countdown:** Филип оправи; работи в админ Settings + на `/coming-soon` когато CS е ON
- Coming soon toggle: OFF = магазин; `/coming-soon` при OFF трябва да води към `/` (source redirect + `public/cs-gate.js`; live paste може да чака след почивката ако още се вижда CS URL)
- Админ: `admin@evtinko-bg.com` (паролата е на хоста / предишен CHECKPOINT — ротация след почивка)

### URL
- https://buy-software.evtinko-bg.com  
- https://buy-software.evtinko-bg.com/api/health  
- https://buy-software.evtinko-bg.com/admin/settings  
- https://buy-software.evtinko-bg.com/coming-soon (само когато CS е ON)

---

## Локален source (`G:\Projects\sell_app`) — sync 16.12 ~09:15

- Branch: `cursor/sell-app-deploy-coolice-6fed`
- Coming soon: `src/lib/coming-soon.ts`, page redirect при OFF, SettingsForm countdown + default OFF
- Public: `cs-gate.js`, `cs-countdown.js`, `admin-countdown-settings.js`, `i18n-account-fix.js`
- Layout Script tags за горните JS
- Account pages → i18n dictionaries
- Paste: `deploy/host/PASTE-CS-GATE.txt`

### Сейфове (тази пауза) — само в проектните папки
- `G:\Projects\sell_app\` — CHECKPOINT/README/TODO/SAVE/CHAT + `_SAFE_2026-12-16\`
- `G:\Projects\sell_app-HOST\` — ops + `_SAFE_2026-12-16\`
- `G:\Projects\all_project_check\` — checkpoint-007, chat-007, plans/20-sell-app.md  
  (**не** в корена `G:\Projects\_SAFE_…`)

---

## След почивката (ред — **без реални плащания**)

1. CS gate: `/coming-soon` при OFF → `/`; потвърди магазин на `/`
2. Чист rebuild/deploy (махане на live chunk хакове)
3. Качване на реални продуктови файлове (не демо `.txt`)
4. Бъгове: coupon burn при PAID; license key след PAID; ДДС редове във фактура (без Stripe ключове)
5. GDPR cookie banner + по-пълни privacy/terms EN+BG
6. SEO: sitemap, robots, JSON-LD
7. Reviews UI · Newsletter blast към CS абонати
8. По желание: magic-link guest download, license pools, CDN, refund/revoke UI

**Остава за накрая:** реални ключове Stripe / PayPal / ePay + `ENABLE_DEMO_PAYMENTS=false` + тест плащане.

### ZIP (само ако трябва пълен redeploy)
- `G:\Projects\sell_app-HOST\buy-software-public_html.zip`
- Правило: хост промени през SSH; нов ZIP само ако няма друг начин
