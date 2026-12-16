# TODO — Buy Software (Auctions Evtinko Ltd.)

Последна актуализация: 16 декември 2026 (Europe/Sofia) — deploy пакет

## Готово

- [x] Next.js магазин (каталог, продукт, количка, checkout)
- [x] Guest checkout + потребителски акаунт
- [x] Плащания: Stripe, PayPal, ePay.bg + демо авто-одобрение
- [x] Сигурни download токени след PAID
- [x] Админ панел + SUPERADMIN + права
- [x] Email verify, PDF фактура, wishlist, 2FA, графики
- [x] EUR + BGN dual price; EN/BG i18n
- [x] Deploy пакет за Coolice (MySQL schema, INSTALL/RESTART, ZIP)
- [x] DNS + SSL за buy-software.evtinko-bg.com (вече на Coolice)
- [x] Локален prod smoke + демо плащане

## Следващи стъпки

- [ ] Coolice: MySQL `evtinkof_buysoftware` + upload `sell_app-HOST.zip` + INSTALL
- [ ] Cron KEEP-ALIVE
- [ ] Потвърждение https://buy-software.evtinko-bg.com/api/health = 200
- [ ] Реални ключове Stripe / PayPal / ePay.bg / SMTP / (по желание) Google/Facebook
- [ ] Смяна на админ парола и `NEXTAUTH_SECRET` на хоста
- [ ] `ENABLE_DEMO_PAYMENTS=false` + `NEXT_PUBLIC_ENABLE_DEMO=false` след реални ключове
- [ ] Качване на реални файлове за продажба
- [ ] Тест на реално плащане (малка сума)

## Известни ограничения

- На машината няма SSH ключ → агентът не качва сам на Coolice
- Без платежни ключове работи само демо плащане
- Без качени файлове download връща демо `.txt`
