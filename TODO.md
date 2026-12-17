# TODO — Buy Software (Auctions Evtinko Ltd.)

Последна актуализация: 17 декември 2026 ~03:17 (Europe/Sofia) — пълен сейф / почивка

## Готово

- [x] Next.js магазин (каталог, продукт, количка, checkout)
- [x] Guest checkout + потребителски акаунт
- [x] Плащания в код: Stripe, PayPal, ePay.bg + демо авто-одобрение
- [x] Сигурни download токени след PAID
- [x] Админ панел + SUPERADMIN + права
- [x] Email verify, PDF фактура, wishlist, 2FA, графики
- [x] EUR + BGN dual price; EN/BG i18n (source)
- [x] Deploy на Coolice · DNS/SSL · health 200 · порт 3018
- [x] KEEP-ALIVE + Prisma engine path (без npm на хоста)
- [x] Coming Soon + countdown в админ (Filip: броячът работи)
- [x] Account EN live hotfix
- [x] Локален sync + сейфове 16.12.2026
- [x] Пълен сейф 17.12.2026 (~03:17) в sell_app / sell_app-HOST / all_project_check

## След почивката — без реални плащания

- [ ] `/coming-soon` при CS OFF → redirect `/` (live, ако още трябва)
- [ ] Чист rebuild/deploy (source i18n + CS gate; без chunk hotfixes)
- [ ] Реални продуктови файлове на хоста
- [ ] Coupon usedCount при PAID (не при create)
- [ ] License key само след PAID
- [ ] ДДС редове / EIK във фактура (без платежни ключове)
- [ ] Cookie consent + GDPR polish (privacy/terms EN+BG)
- [ ] sitemap + robots + JSON-LD
- [ ] Reviews UI (Prisma Review вече има)
- [ ] Newsletter admin към Coming-soon абонати
- [ ] Docs sync (DEPLOY порт/DB) · ротация админ/`NEXTAUTH_SECRET`
- [ ] По желание: guest magic-link download, license pools, CDN, refund/revoke

## За накрая (плащания)

- [ ] Реални ключове Stripe / PayPal / ePay.bg
- [ ] `ENABLE_DEMO_PAYMENTS=false` + `NEXT_PUBLIC_ENABLE_DEMO=false`
- [ ] Webhook Stripe + ePay notify тест с малка сума

## Известни ограничения

- Агентът няма SSH ключ → хостът се пипа с paste от Филип
- Без платежни ключове = само демо плащане
- Без качени файлове download = демо `.txt`
