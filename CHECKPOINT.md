# CHECKPOINT — Buy Software

**Проект:** buy-software.evtinko-bg.com  
**Марка:** Auctions Evtinko Ltd.  
**Репо:** https://github.com/filipovrz/buy_evtinko  
**Дата:** 16 декември 2026, ~04:25 (Europe/Sofia, UTC+2)

---

## Статус: deploy пакет готов — чака Coolice upload

### Инфраструктура (проверено)

| Проверка | Резултат |
|----------|----------|
| DNS `buy-software.evtinko-bg.com` → 212.5.51.47 | OK |
| SSL (SAN включва домейна) | OK |
| HTTPS съдържание | **403** — няма качено приложение |
| SSH от тази машина | **НЕ** (няма private key) |
| Stripe / PayPal / ePay / SMTP ключове | **липсват** |

### Готово в кода / пакета

- Deploy пакет: `deploy/dist/sell_app-HOST.zip` (+ `npm run pack:host`)
- MySQL Prisma schema: `deploy/host/schema.prisma.mysql`
- INSTALL / RESTART / KEEP-ALIVE + `.htaccess` (порт **3017**)
- `.env.production.example` + `DEPLOY.md` + инструкции за Филип
- `/api/health` + Next.js `output: "standalone"`
- Локален prod smoke: health=200, home=200, **демо плащане OK** (`EV-20261216-4JQU05`)

### Блокери за „на живо“

1. Качване през Coolice (File Manager + Terminal) — виж `deploy/host/НАПРАВИ-САМО-ТОВА.txt`
2. MySQL база/потребител `evtinkof_buysoftware` в Coolice
3. Реални платежни ключове (до тогава DEMO=true)

### Достъп локално

- http://localhost:3000 (dev) / standalone smoke на :3017
- Superadmin seed: `admin@evtinko-bg.com` / смени паролата преди прод!

### Следващо

1. Филип: MySQL + upload ZIP + paste INSTALL блока  
2. Cron KEEP-ALIVE  
3. Тест на https://buy-software.evtinko-bg.com/api/health  
4. Реални ключове → DEMO=false → тест с малка сума
