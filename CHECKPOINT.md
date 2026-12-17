# CHECKPOINT — Buy Software

**Проект:** buy-software.evtinko-bg.com  
**Марка:** Auctions Evtinko Ltd.  
**Дата:** 17 декември 2026, ~03:17 (Europe/Sofia, UTC+2)  
**Статус:** ПОЧИВКА — пълен сейф; live UP

---

## Live (Coolice)

- Entry: `./server.js` · порт **3018** · `.htaccess` → `127.0.0.1:3018`
- KEEP-ALIVE cron + `PRISMA_QUERY_ENGINE_LIBRARY` (debian-openssl-1.0.x) — **без npm/npx на хоста**
- SMTP OK · EUR only · Prisma OK
- Account EN hotfix live · **Countdown работи** (Filip)
- Coming soon: toggle OFF = магазин; source redirect `/coming-soon`→`/` при OFF + `public/cs-gate.js`
- Админ: `admin@evtinko-bg.com` (ротация на парола след почивка)

### URL
- https://buy-software.evtinko-bg.com  
- https://buy-software.evtinko-bg.com/api/health  
- https://buy-software.evtinko-bg.com/admin/settings  

---

## Локален source

- Път: `G:\Projects\sell_app`
- Branch: `cursor/sell-app-deploy-coolice-6fed` (последен: fix pause safes paths)
- CS redirect, countdown scripts, layout Script tags, account i18n в source

---

## Сейфове 17.12.2026 ~03:17 — само в проектните папки

| Къде | Какво |
|------|--------|
| `G:\Projects\sell_app\` | CHECKPOINT / README / TODO / SAVE / CHAT_HISTORY / `docs/PAUSE-2026-12-17.md` + **`_SAFE_2026-12-17\`** |
| `G:\Projects\sell_app-HOST\` | ops docs + **`_SAFE_2026-12-17\`** |
| `G:\Projects\all_project_check\` | checkpoint-008, chat-008, plans/20-sell-app.md |

**Не** в корена `G:\Projects\_SAFE_…` и **не** в глобалния `G:\Projects\SAVE.md` (rename индекс).

Предишен сейф 16.12: `_SAFE_2026-12-16` (остава).

---

## След почивката (**без реални плащания**)

1. CS gate live ако `/coming-soon` още се вижда при OFF  
2. Чист rebuild/deploy  
3. Реални продуктови файлове  
4. Coupon при PAID; license след PAID; ДДС/EIK във фактура  
5. GDPR · SEO · Reviews · Newsletter  
6. Ротация админ / `NEXTAUTH_SECRET`  
7. По желание: magic-link, license pools, CDN, refund UI  

**За накрая:** Stripe / PayPal / ePay + демо OFF + тест плащане.

### ZIP (само ако трябва пълен redeploy)
- `G:\Projects\sell_app-HOST\buy-software-public_html.zip`
- Хост промени през SSH; нов ZIP само ако няма друг начин
