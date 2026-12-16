# Deploy — Buy Software (buy-software.evtinko-bg.com)

**Хостинг:** Coolice (LiteSpeed) · **Потребител:** `evtinkof`  
**Публичен URL:** https://buy-software.evtinko-bg.com  
**Часова зона:** Europe/Sofia

---

## Статус на инфраструктурата (проверено 2026-12-16)

| Проверка | Резултат |
|----------|----------|
| DNS A → 212.5.51.47 | OK |
| SSL (Let’s Encrypt SAN включва `buy-software…`) | OK |
| HTTP(S) съдържание | **403** — папката на домейна е празна / без приложение |
| SSH от тази машина | **НЕ** — няма private key (`Permission denied (publickey)`) |
| Реални Stripe/PayPal/ePay/SMTP ключове в `.env` | **липсват** |

Заключение: локалният **upload пакет е готов**; качването става през Coolice File Manager + Terminal (като Find 100K), докато няма SSH ключ на машината.

---

## Пакет за качване

```text
G:\Projects\sell_app\deploy\dist\sell_app-HOST.zip
```

Създаване / обновяване на ZIP:

```powershell
powershell -ExecutionPolicy Bypass -File G:\Projects\sell_app\deploy\scripts\pack-host.ps1
```

Инструкции за Филип (без програмиране):

- `deploy\host\НАПРАВИ-САМО-ТОВА.txt` — първа инсталация
- `deploy\host\ЗА-ФИЛИП-ПРОСТО.txt` — рестарт
- `deploy\КЛЮЧОВЕ-КАКВО-ТРЯБВА.txt` — какво още да се създаде (MySQL, Stripe…)

---

## Какво прави INSTALL на хоста

1. Слага MySQL Prisma schema  
2. Пише `.env` + `.htaccess` (прокси към `127.0.0.1:3017`)  
3. `npm install` → `prisma db push` → seed  
4. `next build` (или ползва готов standalone)  
5. `RESTART.sh` → health check  

**MySQL имена по подразбиране:** `evtinkof_buysoftware` / `evtinkof_buysoftware`

**Cron:** `deploy\host\CRON.txt` (KEEP-ALIVE всяка минута)

---

## Плащания

- Без ключове: `ENABLE_DEMO_PAYMENTS=true` + `NEXT_PUBLIC_ENABLE_DEMO=true` → тест с „Демо плащане“.  
- С ключове: попълни Stripe / PayPal / ePay в `.env`, после и двете demo=false, `bash RESTART.sh`.

Webhook Stripe: `https://buy-software.evtinko-bg.com/api/payments/stripe/webhook`

---

## Локален production smoke (тази машина)

```bash
cd G:\Projects\sell_app
npm run build
npm run start
# http://localhost:3000/api/health
```

SQLite остава за локална разработка (`prisma/schema.prisma` provider=sqlite).
